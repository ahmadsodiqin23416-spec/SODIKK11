// ==================== LOAD PRODUCTS ====================
let allProducts = [];

function loadProducts(filters = {}) {
  let url = '/api/produk?';
  if (filters.kategori) url += `kategori=${encodeURIComponent(filters.kategori)}&`;
  if (filters.cari) url += `cari=${encodeURIComponent(filters.cari)}&`;
  if (filters.harga_min) url += `harga_min=${filters.harga_min}&`;
  if (filters.harga_max) url += `harga_max=${filters.harga_max}&`;

  fetch(url)
    .then(res => res.json())
    .then(products => {
      allProducts = products;
      renderProducts(products);
      
      if (products.length === 0) {
        document.getElementById('noProducts').style.display = 'block';
        document.getElementById('productsGrid').innerHTML = '';
      } else {
        document.getElementById('noProducts').style.display = 'none';
      }
    })
    .catch(err => console.error('Error loading products:', err));
}

function renderProducts(products) {
  const container = document.getElementById('productsGrid');
  
  container.innerHTML = products.map(product => `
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
}

// ==================== FILTER FUNCTIONS ====================
function loadCategories() {
  fetch('/api/kategori')
    .then(res => res.json())
    .then(categories => {
      const container = document.getElementById('categoryFilter');
      container.innerHTML = categories.map(cat => `
        <label>
          <input type="checkbox" value="${cat}" onchange="applyFilters()">
          ${cat}
        </label>
      `).join('');
    })
    .catch(err => console.error('Error loading categories:', err));
}

function applyFilters() {
  const kategori = document.querySelector('#categoryFilter input:checked')?.value || '';
  const cari = document.getElementById('searchInput')?.value || '';
  const harga_min = document.getElementById('minPrice')?.value || '';
  const harga_max = document.getElementById('maxPrice')?.value || '';

  loadProducts({ kategori, cari, harga_min, harga_max });
}

// ==================== SEARCH ====================
const searchInput = document.getElementById('searchInput');
if (searchInput) {
  searchInput.addEventListener('keyup', () => {
    applyFilters();
  });
}

const filterBtn = document.getElementById('filterBtn');
if (filterBtn) {
  filterBtn.addEventListener('click', applyFilters);
}

// ==================== SORT ====================
const sortBy = document.getElementById('sortBy');
if (sortBy) {
  sortBy.addEventListener('change', (e) => {
    const sorted = [...allProducts];
    
    switch(e.target.value) {
      case 'harga-rendah':
        sorted.sort((a, b) => a.harga - b.harga);
        break;
      case 'harga-tinggi':
        sorted.sort((a, b) => b.harga - a.harga);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'populer':
        sorted.sort((a, b) => b.stok - a.stok);
        break;
    }
    
    renderProducts(sorted);
  });
}

// ==================== URL PARAMETERS ====================
function getUrlParameter(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', () => {
  loadCategories();
  
  const kategori = getUrlParameter('kategori');
  const cari = getUrlParameter('cari');
  
  if (kategori) {
    document.querySelector(`#categoryFilter input[value="${kategori}"]`).checked = true;
  }
  
  if (cari) {
    document.getElementById('searchInput').value = cari;
  }
  
  loadProducts({ kategori, cari });
});

// ==================== VIEW PRODUCT DETAIL ====================
function viewProductDetail(productId) {
  fetch(`/api/produk/${productId}`)
    .then(res => res.json())
    .then(product => {
      const modal = document.getElementById('productModal');
      const modalBody = modal.querySelector('#modalBody');
      
      modalBody.innerHTML = `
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
      `;
      
      openModal('productModal');
    })
    .catch(err => console.error('Error loading product:', err));
}
