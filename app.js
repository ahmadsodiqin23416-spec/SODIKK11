const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Mock Data - Database Produk
const products = require('./data/products.json');
let cart = {};
let orders = [];
let users = [];

// ==================== ROUTES ====================

// PAGE ROUTES
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/produk', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'produk.html'));
});

app.get('/keranjang', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'keranjang.html'));
});

app.get('/checkout', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'checkout.html'));
});

app.get('/tentang', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'tentang.html'));
});

app.get('/kontak', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'kontak.html'));
});

app.get('/akun', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'akun.html'));
});

// ==================== API - PRODUK ====================

// GET semua produk
app.get('/api/produk', (req, res) => {
  const { kategori, cari, harga_min, harga_max } = req.query;
  
  let filtered = [...products];
  
  if (kategori) {
    filtered = filtered.filter(p => p.kategori === kategori);
  }
  
  if (cari) {
    filtered = filtered.filter(p => 
      p.nama.toLowerCase().includes(cari.toLowerCase()) ||
      p.deskripsi.toLowerCase().includes(cari.toLowerCase())
    );
  }
  
  if (harga_min) {
    filtered = filtered.filter(p => p.harga >= parseInt(harga_min));
  }
  
  if (harga_max) {
    filtered = filtered.filter(p => p.harga <= parseInt(harga_max));
  }
  
  res.json(filtered);
});

// GET produk by ID
app.get('/api/produk/:id', (req, res) => {
  const produk = products.find(p => p.id === req.params.id);
  
  if (!produk) {
    return res.status(404).json({ error: 'Produk tidak ditemukan' });
  }
  
  res.json(produk);
});

// GET kategori
app.get('/api/kategori', (req, res) => {
  const kategori = [...new Set(products.map(p => p.kategori))];
  res.json(kategori);
});

// ==================== API - KERANJANG ====================

// GET keranjang
app.get('/api/keranjang/:userId', (req, res) => {
  const userId = req.params.userId;
  const userCart = cart[userId] || [];
  
  const cartWithDetails = userCart.map(item => {
    const product = products.find(p => p.id === item.productId);
    return {
      ...item,
      productDetails: product
    };
  });
  
  res.json(cartWithDetails);
});

// ADD ke keranjang
app.post('/api/keranjang/:userId', (req, res) => {
  const userId = req.params.userId;
  const { productId, quantity } = req.body;
  
  if (!cart[userId]) {
    cart[userId] = [];
  }
  
  const existingItem = cart[userId].find(item => item.productId === productId);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart[userId].push({
      id: uuidv4(),
      productId,
      quantity
    });
  }
  
  res.json({ success: true, message: 'Produk ditambahkan ke keranjang' });
});

// UPDATE keranjang
app.put('/api/keranjang/:userId/:itemId', (req, res) => {
  const { userId, itemId } = req.params;
  const { quantity } = req.body;
  
  if (!cart[userId]) {
    return res.status(404).json({ error: 'Keranjang tidak ditemukan' });
  }
  
  const item = cart[userId].find(i => i.id === itemId);
  
  if (!item) {
    return res.status(404).json({ error: 'Item tidak ditemukan' });
  }
  
  if (quantity <= 0) {
    cart[userId] = cart[userId].filter(i => i.id !== itemId);
  } else {
    item.quantity = quantity;
  }
  
  res.json({ success: true });
});

// DELETE dari keranjang
app.delete('/api/keranjang/:userId/:itemId', (req, res) => {
  const { userId, itemId } = req.params;
  
  if (!cart[userId]) {
    return res.status(404).json({ error: 'Keranjang tidak ditemukan' });
  }
  
  cart[userId] = cart[userId].filter(i => i.id !== itemId);
  
  res.json({ success: true });
});

// ==================== API - ORDER ====================

// CREATE order
app.post('/api/order', (req, res) => {
  const {
    userId,
    items,
    totalPrice,
    customerName,
    customerPhone,
    customerEmail,
    address,
    city,
    postalCode,
    paymentMethod
  } = req.body;
  
  const orderId = uuidv4();
  const order = {
    id: orderId,
    userId,
    items,
    totalPrice,
    customerName,
    customerPhone,
    customerEmail,
    address,
    city,
    postalCode,
    paymentMethod,
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  orders.push(order);
  
  // Clear keranjang
  if (cart[userId]) {
    delete cart[userId];
  }
  
  res.json({ success: true, orderId, order });
});

// GET orders by user
app.get('/api/order/:userId', (req, res) => {
  const userId = req.params.userId;
  const userOrders = orders.filter(o => o.userId === userId);
  res.json(userOrders);
});

// GET order by ID
app.get('/api/order/:userId/:orderId', (req, res) => {
  const { userId, orderId } = req.params;
  const order = orders.find(o => o.id === orderId && o.userId === userId);
  
  if (!order) {
    return res.status(404).json({ error: 'Order tidak ditemukan' });
  }
  
  res.json(order);
});

// ==================== API - CONTACT ====================

app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  
  console.log('Pesan Kontak Baru:', {
    name,
    email,
    subject,
    message,
    timestamp: new Date().toISOString()
  });
  
  // Dalam praktik nyata, simpan ke database atau kirim email
  res.json({ success: true, message: 'Pesan berhasil dikirim' });
});

// ==================== ERROR HANDLING ====================

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
