// ==================== LOAD CHECKOUT DATA ====================
function loadCheckoutData() {
  fetch(`/api/keranjang/${userId}`)
    .then(res => res.json())
    .then(cartItems => {
      if (cartItems.length === 0) {
        alert('Keranjang Anda kosong!');
        window.location.href = '/keranjang';
        return;
      }

      // Load order items
      const orderItems = document.getElementById('orderItems');
      let subtotal = 0;
      
      orderItems.innerHTML = cartItems.map(item => {
        const itemTotal = (item.productDetails?.harga || 0) * item.quantity;
        subtotal += itemTotal;
        
        return `
          <div class="order-item">
            <span>${item.productDetails?.nama} x ${item.quantity}</span>
            <span>${formatRupiah(itemTotal)}</span>
          </div>
        `;
      }).join('');

      updateCheckoutSummary(subtotal);
    })
    .catch(err => console.error('Error loading checkout data:', err));
}

function updateCheckoutSummary(subtotal) {
  const shippingCost = document.querySelector('input[name="shipping"]:checked')?.value === 'standard' ? 0 : 
                       document.querySelector('input[name="shipping"]:checked')?.value === 'express' ? 50000 : 100000;
  const tax = Math.floor(subtotal * 0.1);
  const total = subtotal + shippingCost + tax;

  document.getElementById('summarySubtotal').textContent = formatRupiah(subtotal);
  document.getElementById('summaryShipping').textContent = shippingCost === 0 ? 'Gratis' : formatRupiah(shippingCost);
  document.getElementById('summaryTax').textContent = formatRupiah(tax);
  document.getElementById('totalBayar').textContent = formatRupiah(total);

  // Store for form submission
  window.checkoutData = { subtotal, shippingCost, tax, total };
}

// ==================== SHIPPING CHANGE ====================
const shippingOptions = document.querySelectorAll('input[name="shipping"]');
shippingOptions.forEach(option => {
  option.addEventListener('change', () => {
    const subtotal = parseInt(document.getElementById('summarySubtotal').textContent.replace(/\D/g, ''));
    updateCheckoutSummary(subtotal);
  });
});

// ==================== FORM SUBMISSION ====================
const checkoutForm = document.getElementById('checkoutForm');
if (checkoutForm) {
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const customerName = document.getElementById('customerName').value;
    const customerEmail = document.getElementById('customerEmail').value;
    const customerPhone = document.getElementById('customerPhone').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const postalCode = document.getElementById('postalCode').value;
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

    // Get cart items
    fetch(`/api/keranjang/${userId}`)
      .then(res => res.json())
      .then(cartItems => {
        const orderData = {
          userId,
          items: cartItems,
          totalPrice: window.checkoutData.total,
          customerName,
          customerEmail,
          customerPhone,
          address,
          city,
          postalCode,
          paymentMethod
        };

        // Create order
        return fetch('/api/order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderData)
        });
      })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          alert(`Pesanan berhasil dibuat! No. Pesanan: ${data.orderId}`);
          window.location.href = '/akun';
        }
      })
      .catch(err => {
        console.error('Error:', err);
        alert('Gagal membuat pesanan');
      });
  });
}

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', () => {
  loadCheckoutData();
});
