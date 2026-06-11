// ==================== GLOBAL VARIABLES ====================
let userId = localStorage.getItem('userId');
if (!userId) {
  userId = 'user_' + Math.random().toString(36).substr(2, 9);
  localStorage.setItem('userId', userId);
}

let cart = [];

// ==================== NAVBAR & CART ====================
function updateCartCount() {
  fetch(`/api/keranjang/${userId}`)
    .then(res => res.json())
    .then(data => {
      document.querySelectorAll('#cartCount').forEach(el => {
        el.textContent = data.length;
      });
    })
    .catch(err => console.error('Error:', err));
}

// Update cart count on load
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
});

// ==================== HAMBURGER MENU ====================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
  });
}

// ==================== SEARCH BAR ====================
const searchIcon = document.querySelector('.search-icon');
if (searchIcon) {
  searchIcon.addEventListener('click', (e) => {
    e.preventDefault();
    const searchInput = prompt('Cari produk:');
    if (searchInput) {
      window.location.href = `/produk?cari=${encodeURIComponent(searchInput)}`;
    }
  });
}

// ==================== CHECKOUT BUTTON ====================
const checkoutBtn = document.getElementById('checkoutBtn');
if (checkoutBtn) {
  checkoutBtn.addEventListener('click', () => {
    fetch(`/api/keranjang/${userId}`)
      .then(res => res.json())
      .then(data => {
        if (data.length === 0) {
          alert('Keranjang Anda kosong. Silakan tambahkan produk terlebih dahulu.');
        } else {
          window.location.href = '/checkout';
        }
      });
  });
}

// ==================== NEWSLETTER FORM ====================
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    alert('Terima kasih! Email Anda telah terdaftar di newsletter kami.');
    e.target.reset();
  });
}

// ==================== UTILITY FUNCTIONS ====================
function formatRupiah(num) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(num);
}

function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background-color: ${type === 'success' ? '#27AE60' : '#E74C3C'};
    color: white;
    padding: 15px 20px;
    border-radius: 5px;
    z-index: 2000;
    animation: slideIn 0.3s ease;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// ==================== MODAL HANDLING ====================
const modals = document.querySelectorAll('.modal');
const closeButtons = document.querySelectorAll('.close');

closeButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.target.closest('.modal').classList.remove('active');
  });
});

window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal')) {
    e.target.classList.remove('active');
  }
});

function openModal(modalId) {
  document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove('active');
}

// ==================== RESPONSIVE DESIGN ====================
const style = document.createElement('style');
style.textContent = `
@media (max-width: 768px) {
  .nav-menu {
    display: none;
    flex-direction: column;
    position: absolute;
    top: 60px;
    left: 0;
    right: 0;
    background-color: white;
    box-shadow: var(--shadow);
    padding: 15px;
    gap: 10px;
  }

  .nav-menu.active {
    display: flex;
  }

  .hamburger {
    display: flex;
  }

  .products-layout {
    grid-template-columns: 1fr;
  }

  .sidebar {
    position: static;
  }

  .cart-layout,
  .checkout-layout {
    grid-template-columns: 1fr;
  }

  .cart-summary,
  .order-summary,
  .account-sidebar {
    position: static;
  }

  .promo .container {
    grid-template-columns: repeat(2, 1fr);
  }

  .testimonials-grid,
  .categories-grid,
  .team-grid,
  .dashboard-stats,
  .achievements,
  .why-choose-us {
    grid-template-columns: 1fr;
  }

  .mission-vision {
    grid-template-columns: 1fr;
  }

  .account-layout {
    grid-template-columns: 1fr;
  }

  .contact-layout {
    grid-template-columns: 1fr;
  }

  .faq-grid {
    grid-template-columns: 1fr;
  }

  .hero-content h1 {
    font-size: 28px;
  }

  .section-title {
    font-size: 24px;
  }

  .cart-item {
    grid-template-columns: 80px 1fr;
  }

  .cart-item-actions {
    grid-column: 1 / -1;
  }

  .newsletter-form {
    flex-direction: column;
  }

  .footer-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .logo span {
    display: none;
  }

  .nav-icons {
    gap: 10px;
  }

  .hero {
    padding: 50px 20px;
  }

  .hero-content h1 {
    font-size: 20px;
  }

  .hero-content p {
    font-size: 14px;
  }

  .products-grid {
    grid-template-columns: 1fr;
  }

  .section-title {
    font-size: 20px;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .product-modal-content {
    max-width: 95%;
  }
}
`;
document.head.appendChild(style);
