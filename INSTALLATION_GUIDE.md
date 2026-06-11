# 📖 PANDUAN INSTALASI & SETUP - SODIKK Bangunan

## 🎯 Tujuan
Panduan lengkap untuk menginstal, menjalankan, dan mengembangkan website toko bangunan SODIKK.

---

## 📋 Persyaratan Sistem

Sebelum memulai, pastikan komputer Anda memiliki:

### 1. **Node.js dan npm**
- **Node.js**: v14 atau lebih baru
- **npm**: v6 atau lebih baru (biasanya included dengan Node.js)

Cek versi:
```bash
node --version
npm --version
```

### 2. **Git** (opsional)
```bash
git --version
```

### 3. **Text Editor/IDE**
- VS Code (recommended)
- Sublime Text
- WebStorm
- Atau editor favorit Anda

---

## 🚀 Langkah Instalasi

### Step 1: Download/Clone Project
```bash
# Jika menggunakan git
git clone <repository-url>
cd SODIKK11

# Atau ekstrak file yang sudah di-download
cd SODIKK11
```

### Step 2: Install Dependencies
```bash
npm install
```

Proses ini akan mengunduh semua package yang diperlukan:
- Express.js (web framework)
- Body-parser (middleware)
- CORS (cross-origin support)
- UUID (unique ID generator)

### Step 3: Jalankan Server
```bash
npm start
```

Anda akan melihat pesan:
```
Server berjalan di http://localhost:3000
```

### Step 4: Buka Browser
Buka browser favorit Anda dan kunjungi:
```
http://localhost:3000
```

Selesai! Website sudah siap digunakan. ✨

---

## 🔧 Perintah Useful

```bash
# Jalankan server dengan auto-reload (development)
npm run dev

# Hentikan server
Ctrl + C (Windows/Linux) atau Cmd + C (Mac)

# Install package baru
npm install <package-name>

# Update semua package
npm update

# Cek keamanan package
npm audit

# Hapus dependencies
rm -rf node_modules
npm install
```

---

## 📁 Struktur Folder

```
SODIKK11/
│
├── 📄 app.js                    # Server utama
├── 📄 package.json              # Dependencies & scripts
├── 📄 README.md                 # Dokumentasi utama
├── 📄 QUICK_START.md            # Panduan cepat
├── 📄 API_DOCUMENTATION.md      # Dokumentasi API
│
├── 📁 data/
│   └── products.json            # Database produk
│
├── 📁 public/                   # File frontend (diakses langsung)
│   ├── index.html               # Halaman beranda
│   ├── produk.html              # Katalog produk
│   ├── keranjang.html           # Shopping cart
│   ├── checkout.html            # Checkout
│   ├── tentang.html             # About us
│   ├── kontak.html              # Contact
│   ├── akun.html                # User account
│   ├── 404.html                 # Error page
│   │
│   ├── 📁 css/
│   │   ├── style.css            # Styling utama (2500+ lines)
│   │   └── responsive.css       # Mobile responsive
│   │
│   └── 📁 js/
│       ├── main.js              # Global functions
│       ├── home.js              # Homepage logic
│       ├── produk.js            # Products page
│       ├── keranjang.js         # Cart functions
│       ├── checkout.js          # Checkout logic
│       ├── kontak.js            # Contact form
│       └── akun.js              # Account management
│
├── 📁 src/                      # Backend code (untuk development)
│   ├── routes/                  # API routes
│   ├── controllers/             # Business logic
│   └── middleware/              # Custom middleware
│
└── 📁 node_modules/            # Dependencies (auto-generated)
```

---

## 🌐 URLs yang Tersedia

| URL | Halaman |
|-----|---------|
| http://localhost:3000 | Beranda |
| http://localhost:3000/produk | Katalog Produk |
| http://localhost:3000/keranjang | Shopping Cart |
| http://localhost:3000/checkout | Checkout |
| http://localhost:3000/tentang | Tentang Kami |
| http://localhost:3000/kontak | Hubungi Kami |
| http://localhost:3000/akun | Akun Saya |

---

## 🔍 Testing Fitur

### 1. Homepage
- ✅ Lihat hero banner
- ✅ Scroll dan lihat promo
- ✅ Klik kategori produk
- ✅ Subscribe newsletter

### 2. Katalog Produk
- ✅ Lihat semua produk
- ✅ Filter by kategori
- ✅ Cari produk
- ✅ Filter by harga
- ✅ Klik produk untuk detail
- ✅ Tambah ke keranjang

### 3. Shopping Cart
- ✅ Lihat item di cart
- ✅ Update quantity
- ✅ Hapus item
- ✅ Lihat total

### 4. Checkout
- ✅ Isi form pengiriman
- ✅ Pilih metode pengiriman
- ✅ Pilih metode pembayaran
- ✅ Konfirmasi order

### 5. Other Pages
- ✅ Tentang Kami
- ✅ Kontak & FAQ
- ✅ Akun Saya

---

## 🎨 Customization

### Ubah Nama Perusahaan
Edit di **semua file HTML**:
```html
<!-- Dari: -->
<span>SODIKK Bangunan</span>

<!-- Menjadi: -->
<span>Nama Toko Anda</span>
```

### Ubah Warna Tema
Edit `public/css/style.css`:
```css
:root {
  --primary-color: #FF6B35;      /* Warna utama (orange) */
  --secondary-color: #004E89;    /* Warna sekunder (biru) */
  --dark-color: #1a1a1a;         /* Warna gelap */
  ...
}
```

### Ubah Logo
Edit semua `<i class="fas fa-hammer"></i>` dengan icon FontAwesome lain.

Lihat daftar icon di: https://fontawesome.com/icons

### Ubah Kontak Perusahaan
Edit di:
- `public/index.html` (footer)
- `public/tentang.html`
- `public/kontak.html`

### Edit Produk
Edit `data/products.json`:
```json
{
  "id": "1",
  "nama": "Nama Produk",
  "kategori": "Kategori",
  "harga": 100000,
  "hargaAsli": 150000,
  ...
}
```

---

## 🐛 Troubleshooting

### ❌ Error: "npm command not found"
**Solusi**: Install Node.js dari https://nodejs.org/

### ❌ Error: "Port 3000 already in use"
**Solusi**: 
```bash
# Cari process yang menggunakan port 3000
lsof -i :3000

# Kill process (ganti PID dengan nomor dari output atas)
kill -9 <PID>
```

### ❌ Error: "Cannot find module"
**Solusi**:
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### ❌ CSS/JavaScript tidak load
**Solusi**:
- Clear browser cache (Ctrl+Shift+Delete)
- Refresh halaman (Ctrl+F5 atau Cmd+Shift+R)
- Restart server

### ❌ Halaman error 404
**Solusi**: Pastikan URL benar, cek di QUICK_START.md

---

## 📱 Testing di Mobile

### Menggunakan Chrome DevTools
1. Buka website di Chrome
2. Tekan `F12` atau `Ctrl+Shift+I`
3. Klik ikon "Toggle device toolbar" (atau Ctrl+Shift+M)
4. Pilih device dari dropdown

### Menggunakan Device Real
1. Pastikan komputer dan device di network yang sama
2. Cari IP address komputer: `ipconfig` (Windows) atau `ifconfig` (Mac/Linux)
3. Di device, akses: `http://<IP>:3000`

---

## 🚢 Deployment

### Persiapan untuk Production

Sebelum deploy, ubah di `app.js`:
```javascript
const PORT = process.env.PORT || 3000;
```

### Deploy ke Heroku
```bash
# Login ke Heroku
heroku login

# Create app
heroku create nama-app-anda

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### Deploy ke AWS, DigitalOcean, atau Hosting lain
- Upload semua file ke server
- SSH ke server dan jalankan `npm install && npm start`

---

## 📚 Referensi & Resource

### Documentation
- Express.js: https://expressjs.com/
- Node.js: https://nodejs.org/docs/
- JavaScript: https://developer.mozilla.org/en-US/docs/Web/JavaScript/

### Tools
- VS Code: https://code.visualstudio.com/
- Postman (API testing): https://www.postman.com/
- Git: https://git-scm.com/

### Learning
- MDN Web Docs: https://developer.mozilla.org/
- CSS-Tricks: https://css-tricks.com/
- Dev.to: https://dev.to/

---

## 💡 Tips & Best Practices

1. **Selalu gunakan version control (Git)**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Buat `.env` file untuk environment variables**
   ```
   PORT=3000
   DATABASE_URL=...
   API_KEY=...
   ```

3. **Backup data secara regular**

4. **Test di berbagai browser**
   - Chrome
   - Firefox
   - Safari
   - Edge

5. **Optimalkan performance**
   - Compress images
   - Minify CSS/JS
   - Enable caching

---

## 🤝 Support & Help

Jika mengalami masalah:
1. Baca dokumentasi di README.md
2. Cek QUICK_START.md
3. Lihat API_DOCUMENTATION.md
4. Search di Google atau Stack Overflow
5. Hubungi tim support

---

## ✅ Checklist Setup Berhasil

- [ ] Node.js dan npm terinstall
- [ ] Dependencies terinstall dengan `npm install`
- [ ] Server berjalan dengan `npm start`
- [ ] Website terbuka di http://localhost:3000
- [ ] Semua halaman dapat diakses
- [ ] Tombol "Tambah ke Keranjang" bekerja
- [ ] Checkout dapat diakses
- [ ] CSS dan JS load dengan benar
- [ ] Website responsive di mobile

Jika semua checklist terceklis, selamat! Setup berhasil! 🎉

---

## 📝 Catatan

- Versi demo ini menggunakan in-memory database (data tidak persist)
- Untuk production, gunakan database real seperti MongoDB atau MySQL
- Setup payment gateway untuk pembayaran real
- Implementasi authentication untuk keamanan

---

**Terima kasih telah menggunakan SODIKK Bangunan!** 

Selamat mengembangkan website Anda! 🚀
