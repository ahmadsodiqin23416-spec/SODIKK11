// ==================== LOAD FEATURED PRODUCTS ====================
function loadFeaturedProducts() {
  fetch('/api/produk?harga_max=500000')
    .then(res => res.json())
    .then(products => {
      const featured = products.slice(0, 6);
      const container = document.getElementById('featuredProducts');
      
      container.innerHTML = featured.map(product => `
        <div class="product-card" onclick="viewProductDetail('${product.id}')">
          <div class="product-image">
            <img src="${product.gambar}" alt="${product.nama}">
            ${product.hargaAsli > product.harga ? `<span class="product-badge">-${Math.round((1 - product.harga / product.hargaAsli) * 100)}%</span>` : ''}
          </div>
          <div class="product-info">
            <div class="product-name">${product.nama}</div>
            <div class="product-category">${product.kategori}</div>
            <div class="product-price">
              <span class="current-price">${formatRupiah(product.harga)}</span>
              ${product.hargaAsli > product.harga ? `<span class="original-price">${formatRupiah(product.hargaAsli)}</span>` : ''}
            </div>
            <div class="product-rating">★★★★★ (${product.rating})</div>
            <div class="product-footer">
              <button class="btn-addcart" onclick="addToCart(event, '${product.id}')">
                <i class="fas fa-shopping-cart"></i> Tambah
              </button>
              <button class="btn-wishlist" onclick="addToWishlist(event, '${product.id}')">
                <i class="fas fa-heart"></i>
              </button>
            </div>
          </div>
        </div>
      `).join('');
    })
    .catch(err => console.error('Error loading featured products:', err));
}

// ==================== LOAD CATEGORIES ====================
function loadCategories() {
  fetch('/api/kategori')
    .then(res => res.json())
    .then(categories => {
      const container = document.getElementById('categoriesGrid');
      
      const categoryIcons = {
        'Keramik': 'fa-cube',
        'Cat & Coating': 'fa-paint-brush',
        'Besi & Baja': 'fa-hammer',
        'Kayu & Rangka': 'fa-tree',
        'Material Dasar': 'fa-layer-group',
        'Pipa & Fitting': 'fa-pipe',
        'Pintu & Jendela': 'fa-door-open',
        'Atap & Finishing': 'fa-house',
        'Kaca & Aksesoris': 'fa-window-maximize',
        'Lem & Perekat': 'fa-droplet',
        'Listrik & Lighting': 'fa-lightbulb',
        'Wallpaper & Finishing': 'fa-image'
      };
      
      container.innerHTML = categories.map(cat => `
        <div class="category-card" onclick="goToCategory('${cat}')">
          <div class="category-icon">
            <i class="fas ${categoryIcons[cat] || 'fa-box'}"></i>
          </div>
          <div class="category-name">${cat}</div>
        </div>
      `).join('');
    })
    .catch(err => console.error('Error loading categories:', err));
}

// ==================== EVENT HANDLERS ====================
function viewProductDetail(productId) {
  fetch(`/api/produk/${productId}`)
    .then(res => res.json())
    .then(product => {
      const modal = document.getElementById('productModal') || createProductModal();
      const modalBody = modal.querySelector('#modalBody');
      
      modalBody.innerHTML = `
        <div class="product-modal-content">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div>
              <img src="${product.gambar}" alt="${product.nama}" style="width: 100%; border-radius: 8px;">
            </div>
            <div>
              <h2>${product.nama}</h2>
              <div style="color: #999; margin: 10px 0;">${product.kategori}</div>
              <div style="display: flex; gap: 10px; margin: 15px 0;">
                <span style="font-size: 24px; font-weight: bold; color: #FF6B35;">${formatRupiah(product.harga)}</span>
                ${product.hargaAsli > product.harga ? `<span style="font-size: 16px; text-decoration: line-through; color: #999;">${formatRupiah(product.hargaAsli)}</span>` : ''}
              </div>
              <div style="color: #FFC107; margin-bottom: 15px;">★★★★★ (${product.rating})</div>
              <p style="color: #666; line-height: 1.6; margin-bottom: 15px;">${product.deskripsi}</p>
              
              <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin-bottom: 15px;">
                <h4 style="margin-bottom: 10px;">Spesifikasi:</h4>
                ${Object.entries(product.spesifikasi || {}).map(([key, val]) => `
                  <div style="display: flex; justify-content: space-between; padding: 5px 0;">
                    <span style="color: #666;">${key}:</span>
                    <strong>${val}</strong>
                  </div>
                `).join('')}
              </div>
              
              <div style="display: flex; gap: 10px;">
                <button class="btn btn-primary" onclick="addToCart(event, '${product.id}')" style="flex: 1;">
                  <i class="fas fa-shopping-cart"></i> Tambah ke Keranjang
                </button>
                <button class="btn btn-secondary" onclick="addToWishlist(event, '${product.id}')">
                  <i class="fas fa-heart"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
      
      openModal('productModal');
    })
    .catch(err => console.error('Error loading product:', err));
}

function goToCategory(category) {
  window.location.href = `/produk?kategori=${encodeURIComponent(category)}`;
}

function addToCart(event, productId) {
  event.stopPropagation();
  
  fetch(`/api/keranjang/${userId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId, quantity: 1 })
  })
  .then(res => res.json())
  .then(data => {
    showNotification('Produk berhasil ditambahkan ke keranjang!');
    updateCartCount();
  })
  .catch(err => {
    console.error('Error:', err);
    showNotification('Gagal menambahkan produk', 'error');
  });
}

function addToWishlist(event, productId) {
  event.stopPropagation();
  
  let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
  if (!wishlist.includes(productId)) {
    wishlist.push(productId);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    showNotification('Produk ditambahkan ke wishlist!');
  } else {
    showNotification('Produk sudah ada di wishlist', 'error');
  }
}

function createProductModal() {
  const modal = document.createElement('div');
  modal.id = 'productModal';
  modal.className = 'modal';
  modal.innerHTML = `
    <div class="modal-content">
      <span class="close">&times;</span>
      <div id="modalBody"></div>
    </div>
  `;
  document.body.appendChild(modal);
  
  modal.querySelector('.close').addEventListener('click', () => {
    modal.classList.remove('active');
  });
  
  return modal;
}

// ==================== INITIALIZE ON LOAD ====================
document.addEventListener('DOMContentLoaded', () => {
  loadFeaturedProducts();
  loadCategories();
});
