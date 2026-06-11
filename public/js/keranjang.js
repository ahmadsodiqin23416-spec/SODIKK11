// ==================== LOAD CART ====================
function loadCart() {
  fetch(`/api/keranjang/${userId}`)
    .then(res => res.json())
    .then(cartItems => {
      const container = document.getElementById('cartItems');
      const emptyCart = document.getElementById('emptyCart');
      
      if (cartItems.length === 0) {
        container.innerHTML = '';
        emptyCart.style.display = 'block';
        updateCartSummary([]);
      } else {
        emptyCart.style.display = 'none';
        container.innerHTML = cartItems.map(item => `
          <div class="cart-item">
            <div class="cart-item-image">
              <img src="${item.productDetails?.gambar}" alt="${item.productDetails?.nama}">
            </div>
            <div class="cart-item-details">
              <h4>${item.productDetails?.nama}</h4>
              <p>${item.productDetails?.kategori}</p>
              <div class="cart-item-price">${formatRupiah(item.productDetails?.harga)}</div>
              <div class="quantity-control">
                <button onclick="updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                <input type="number" value="${item.quantity}" readonly>
                <button onclick="updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
              </div>
            </div>
            <div class="cart-item-actions">
              <button onclick="removeFromCart('${item.id}')" title="Hapus"><i class="fas fa-trash"></i></button>
            </div>
          </div>
        `).join('');
        updateCartSummary(cartItems);
      }
    })
    .catch(err => console.error('Error loading cart:', err));
}

// ==================== UPDATE QUANTITY ====================
function updateQuantity(itemId, newQuantity) {
  if (newQuantity <= 0) {
    removeFromCart(itemId);
    return;
  }

  fetch(`/api/keranjang/${userId}/${itemId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ quantity: newQuantity })
  })
  .then(res => res.json())
  .then(data => {
    loadCart();
    updateCartCount();
  })
  .catch(err => console.error('Error:', err));
}

// ==================== REMOVE FROM CART ====================
function removeFromCart(itemId) {
  if (confirm('Hapus produk ini dari keranjang?')) {
    fetch(`/api/keranjang/${userId}/${itemId}`, {
      method: 'DELETE'
    })
    .then(res => res.json())
    .then(data => {
      loadCart();
      updateCartCount();
      showNotification('Produk dihapus dari keranjang');
    })
    .catch(err => console.error('Error:', err));
  }
}

// ==================== UPDATE SUMMARY ====================
function updateCartSummary(cartItems) {
  let subtotal = 0;
  
  cartItems.forEach(item => {
    subtotal += (item.productDetails?.harga || 0) * item.quantity;
  });

  const discount = 0;
  const tax = Math.floor(subtotal * 0.1);
  const shipping = subtotal > 500000 ? 0 : 0; // Gratis untuk semua di demo ini
  const total = subtotal - discount + tax + shipping;

  document.getElementById('subtotal').textContent = formatRupiah(subtotal);
  document.getElementById('discount').textContent = formatRupiah(discount);
  document.getElementById('tax').textContent = formatRupiah(tax);
  document.getElementById('shipping').textContent = shipping === 0 ? 'Gratis' : formatRupiah(shipping);
  document.getElementById('total').textContent = formatRupiah(total);
}

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', () => {
  loadCart();
});
