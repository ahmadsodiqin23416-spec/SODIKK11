// ==================== ACCOUNT TABS ====================
const menuItems = document.querySelectorAll('.menu-item');
const tabContents = document.querySelectorAll('.tab-content');

menuItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Remove active class from all items and tabs
    menuItems.forEach(m => m.classList.remove('active'));
    tabContents.forEach(t => t.classList.remove('active'));
    
    // Add active class to clicked item
    item.classList.add('active');
    
    // Get and show corresponding tab
    const tabName = item.dataset.tab + '-tab';
    const tabElement = document.getElementById(tabName);
    if (tabElement) {
      tabElement.classList.add('active');
    }
  });
});

// Set default active tab
menuItems[0].classList.add('active');
tabContents[0].classList.add('active');

// ==================== LOGOUT ====================
const logoutBtn = document.querySelector('.logout-btn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (confirm('Anda yakin ingin keluar?')) {
      localStorage.removeItem('userId');
      window.location.href = '/';
    }
  });
}

// ==================== PROFILE FORM ====================
const profileForm = document.querySelector('.profile-form');
if (profileForm) {
  profileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Profil berhasil diperbarui!');
  });
}

// ==================== ADDRESS MANAGEMENT ====================
const addressCards = document.querySelectorAll('.address-card');
addressCards.forEach(card => {
  const buttons = card.querySelectorAll('button');
  buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (btn.textContent.includes('Edit')) {
        alert('Fitur edit alamat akan segera hadir');
      } else if (btn.textContent.includes('Hapus')) {
        if (confirm('Hapus alamat ini?')) {
          card.remove();
          alert('Alamat berhasil dihapus');
        }
      } else if (btn.textContent.includes('Default')) {
        // Remove badge from all
        document.querySelectorAll('.address-card .badge').forEach(b => b.remove());
        // Add badge to this card
        const badge = document.createElement('span');
        badge.className = 'badge';
        badge.textContent = 'Default';
        card.querySelector('.address-header').appendChild(badge);
        alert('Alamat default berhasil diubah');
      }
    });
  });
});

// ==================== SETTINGS ====================
const settingsGroup = document.querySelectorAll('.settings-group button');
settingsGroup.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    if (btn.textContent.includes('Password')) {
      alert('Fitur ubah password akan segera hadir');
    } else if (btn.textContent.includes('Verifikasi')) {
      alert('Email Anda sudah terverifikasi!');
    }
  });
});

// ==================== ORDER FILTER ====================
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    alert('Filter untuk status: ' + btn.textContent);
  });
});

// ==================== WISHLIST ====================
function loadWishlist() {
  const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
  
  if (wishlist.length === 0) {
    const wishlistGrid = document.querySelector('.wishlist-grid');
    if (wishlistGrid) {
      wishlistGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">Wishlist Anda kosong</p>';
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadWishlist();
});
