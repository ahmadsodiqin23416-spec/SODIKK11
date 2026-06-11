# SODIKK Bangunan - Website Toko Bangunan Lengkap

Website e-commerce lengkap untuk toko bangunan dengan fitur-fitur profesional dan modern.

## 🎯 Fitur Utama

### 1. **Frontend (HTML/CSS/JavaScript)**
- ✅ Homepage dengan hero banner dan produk unggulan
- ✅ Katalog produk dengan filter kategori dan harga
- ✅ Search functionality
- ✅ Shopping cart dengan manajemen quantity
- ✅ Checkout dengan berbagai metode pembayaran
- ✅ Profil pengguna dan order history
- ✅ Wishlist
- ✅ Responsive design untuk mobile dan desktop
- ✅ About Us dan Contact Us
- ✅ FAQ dan Testimonial

### 2. **Backend (Node.js + Express)**
- ✅ REST API untuk produk, keranjang, dan order
- ✅ Filter dan search produk
- ✅ Manajemen keranjang belanja
- ✅ Order processing
- ✅ Contact form handling
- ✅ Static file serving

### 3. **Database**
- ✅ 15+ produk dengan kategori beragam
- ✅ Sistem rating dan review
- ✅ Spesifikasi produk detail

## 📋 Struktur Project

```
SODIKK11/
├── app.js                 # Main server file
├── package.json           # Dependencies
├── data/
│   └── products.json      # Database produk
├── public/
│   ├── index.html         # Homepage
│   ├── produk.html        # Katalog produk
│   ├── keranjang.html     # Shopping cart
│   ├── checkout.html      # Checkout page
│   ├── tentang.html       # About page
│   ├── kontak.html        # Contact page
│   ├── akun.html          # User account
│   ├── 404.html           # Error page
│   ├── css/
│   │   ├── style.css      # Main styles
│   │   └── responsive.css # Responsive design
│   └── js/
│       ├── main.js        # Global functions
│       ├── home.js        # Homepage logic
│       ├── produk.js      # Products page logic
│       ├── keranjang.js   # Cart logic
│       ├── checkout.js    # Checkout logic
│       ├── kontak.js      # Contact form
│       └── akun.js        # Account management
├── src/
│   ├── routes/
│   ├── controllers/
│   └── middleware/
└── README.md
```

## 🚀 Cara Menjalankan

### Persyaratan
- Node.js v14+ 
- npm atau yarn

### Instalasi

1. **Clone atau masuk ke direktori project**
```bash
cd /workspaces/SODIKK11
```

2. **Install dependencies**
```bash
npm install
```

3. **Jalankan server**
```bash
npm start
```

atau untuk development mode dengan auto-reload:
```bash
npm run dev
```

4. **Akses website**
Buka browser dan kunjungi: `http://localhost:3000`

## 📱 Halaman-Halaman

### 1. **Homepage** (`/`)
- Hero banner dengan call-to-action
- Promo dan keuntungan berbelanja
- Produk unggulan
- Kategori produk
- Testimonial pelanggan
- Newsletter subscription

### 2. **Katalog Produk** (`/produk`)
- Daftar semua produk
- Filter berdasarkan kategori
- Filter berdasarkan range harga
- Search produk
- Sort (harga, rating, terbaru)
- Detail produk dalam modal

### 3. **Keranjang Belanja** (`/keranjang`)
- Tampilkan semua item di keranjang
- Update quantity
- Hapus item
- Ringkasan pesanan
- Kode promo (demo)

### 4. **Checkout** (`/checkout`)
- Data pengiriman
- Pilihan metode pengiriman
- Pilihan metode pembayaran
- Ringkasan pesanan
- Konfirmasi dan proses pembayaran

### 5. **Tentang Kami** (`/tentang`)
- Sejarah perusahaan
- Misi dan visi
- Kenapa pilih kami
- Prestasi dan penghargaan
- Tim perusahaan

### 6. **Hubungi Kami** (`/kontak`)
- Form kontak
- Informasi kontak
- Peta lokasi
- FAQ

### 7. **Akun Saya** (`/akun`)
- Dashboard dengan statistik
- History pesanan
- Edit profil
- Manajemen alamat
- Metode pembayaran
- Wishlist
- Pengaturan akun

## 🛍️ Produk Kategori

1. **Keramik** - Keramik lantai dan dinding
2. **Cat & Coating** - Cat dan finishing
3. **Besi & Baja** - Besi beton dan pipa baja
4. **Kayu & Rangka** - Kayu jati dan rangka
5. **Material Dasar** - Semen, pasir, batu bata
6. **Pipa & Fitting** - Pipa PVC dan fitting
7. **Pintu & Jendela** - Pintu kayu dan jendela aluminium
8. **Atap & Finishing** - Genteng dan atap
9. **Kaca & Aksesoris** - Kaca tempered dan aksesoris
10. **Lem & Perekat** - Lem kayu dan perekat
11. **Listrik & Lighting** - Lampu dan kabel listrik
12. **Wallpaper & Finishing** - Wallpaper dan finishing

## 💰 Fitur Pembayaran

Metode pembayaran yang tersedia:
- Transfer Bank
- E-Wallet (Dana, OVO, LINKAJA)
- Kartu Kredit (Visa, Mastercard, Amex)
- Bayar di Tempat (COD)

## 📦 Metode Pengiriman

- **Standar** (5-7 hari) - Gratis untuk pembelian > Rp 500.000
- **Express** (1-2 hari) - Rp 50.000
- **Same Day** (Hari yang sama) - Rp 100.000 (Jakarta only)

## 🔐 Fitur Keamanan

- ✅ User session management dengan localStorage
- ✅ CORS enabled
- ✅ Input validation
- ✅ Error handling

## 📊 API Endpoints

### Produk
- `GET /api/produk` - Get semua produk (with filters)
- `GET /api/produk/:id` - Get detail produk
- `GET /api/kategori` - Get semua kategori

### Keranjang
- `GET /api/keranjang/:userId` - Get keranjang
- `POST /api/keranjang/:userId` - Add ke keranjang
- `PUT /api/keranjang/:userId/:itemId` - Update item
- `DELETE /api/keranjang/:userId/:itemId` - Remove item

### Order
- `POST /api/order` - Create order
- `GET /api/order/:userId` - Get user orders
- `GET /api/order/:userId/:orderId` - Get order detail

### Contact
- `POST /api/contact` - Submit contact form

## 🎨 Styling

Website menggunakan:
- **Color Scheme**: Primary (#FF6B35), Secondary (#004E89)
- **Font**: Segoe UI, Tahoma, Geneva, Verdana
- **Responsive Breakpoints**: 768px (tablet), 480px (mobile)
- **Icons**: FontAwesome 6.4

## 🚀 Performance

- Optimized images dengan placeholder
- Lazy loading
- Minified CSS dan JavaScript
- Efficient API calls
- Local storage untuk cart persistence

## 📝 Pengembangan Selanjutnya

Fitur yang dapat ditambahkan:
- [ ] User authentication dengan JWT
- [ ] Database real (MongoDB, MySQL, PostgreSQL)
- [ ] Payment gateway integration (Midtrans, Stripe)
- [ ] Email notification
- [ ] Admin dashboard
- [ ] Analytics dan reporting
- [ ] Live chat support
- [ ] Product reviews dan ratings
- [ ] Multiple language support
- [ ] Dark mode

## 🤝 Kontribusi

Silakan fork project ini dan buat pull request untuk kontribusi.

## 📄 Lisensi

MIT License - Silakan gunakan project ini untuk pembelajaran dan komersial.

## 📞 Support

Untuk pertanyaan dan support:
- Email: info@sodikk.com
- WhatsApp: (021) 8123-4567
- Website: www.sodikk.com

---

**Dibuat dengan ❤️ oleh SODIKK Team**

Terima kasih telah menggunakan website SODIKK Bangunan!