# PANDUAN QUICK START - SODIKK Bangunan

## ⚡ Mulai Cepat dalam 5 Menit

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Jalankan Server
```bash
npm start
```

### Step 3: Buka Browser
Kunjungi: `http://localhost:3000`

Selesai! Website Anda sudah berjalan! 🎉

---

## 📌 Struktur File Penting

| File | Fungsi |
|------|--------|
| `app.js` | Server utama |
| `package.json` | Dependencies management |
| `public/index.html` | Homepage |
| `public/produk.html` | Katalog produk |
| `public/keranjang.html` | Shopping cart |
| `public/checkout.html` | Checkout page |
| `public/css/style.css` | Styling utama |
| `public/js/main.js` | JavaScript global |
| `data/products.json` | Database produk |

---

## 🔧 Commands Penting

```bash
# Install dependencies
npm install

# Jalankan server
npm start

# Development dengan auto-reload
npm run dev

# Hentikan server
Ctrl + C
```

---

## 📍 Navigasi Website

- **Beranda**: http://localhost:3000/
- **Produk**: http://localhost:3000/produk
- **Keranjang**: http://localhost:3000/keranjang
- **Checkout**: http://localhost:3000/checkout
- **Tentang**: http://localhost:3000/tentang
- **Kontak**: http://localhost:3000/kontak
- **Akun**: http://localhost:3000/akun

---

## 🧪 Testing Fitur

### 1. Test Homepage
- Lihat hero banner
- Scroll ke bawah untuk promo
- Klik kategori produk

### 2. Test Katalog Produk
- Filter berdasarkan kategori
- Cari produk dengan keyword
- Klik pada produk untuk lihat detail
- Tambahkan ke keranjang

### 3. Test Shopping Cart
- Lihat produk di keranjang
- Update quantity
- Lihat total harga
- Klik "Lanjut Checkout"

### 4. Test Checkout
- Isi data pengiriman
- Pilih metode pengiriman
- Pilih metode pembayaran
- Klik "Konfirmasi dan Bayar"

### 5. Test Lainnya
- Kunjungi halaman About
- Isi form kontak
- Lihat akun dan history

---

## 💾 Data Demo

Website sudah dilengkapi dengan:
- 15 produk demo dengan berbagai kategori
- Rating dan harga
- Spesifikasi lengkap

Data tersimpan di: `data/products.json`

---

## 🎨 Customization

### Ubah Logo dan Branding
Edit di semua file HTML:
```html
<span>SODIKK Bangunan</span>
```

### Ubah Warna Tema
Edit di `public/css/style.css`:
```css
--primary-color: #FF6B35;
--secondary-color: #004E89;
```

### Ubah Kontak Perusahaan
Edit di footer atau halaman kontak

---

## 📱 Responsive Testing

- Desktop: Buka di browser biasa
- Mobile: Gunakan Chrome DevTools (F12) > Toggle device toolbar

---

## 🐛 Troubleshooting

### Port 3000 Sudah Digunakan
```bash
# Lihat process yang menggunakan port 3000
lsof -i :3000

# Kill process
kill -9 <PID>
```

### Error Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### CSS/JS Tidak Load
- Clear browser cache (Ctrl + Shift + Delete)
- Refresh halaman (Ctrl + F5)

---

## 📊 API Testing

Anda bisa test API menggunakan Postman atau cURL:

```bash
# Get semua produk
curl http://localhost:3000/api/produk

# Get kategori
curl http://localhost:3000/api/kategori

# Get produk by ID
curl http://localhost:3000/api/produk/1
```

---

## 🚀 Next Steps

1. Customize data produk di `data/products.json`
2. Hubungkan ke database real
3. Implement payment gateway
4. Deploy ke hosting

---

## 📞 Support

Jika ada pertanyaan, silakan buka issue di repository atau hubungi tim!

Happy coding! 🎉
