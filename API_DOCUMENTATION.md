# API Documentation - SODIKK Bangunan

## Base URL
```
http://localhost:3000/api
```

## Authentication
Tidak ada authentication khusus. User diidentifikasi berdasarkan `userId` di localStorage.

---

## Endpoints

### 1. PRODUK

#### Get Semua Produk
```
GET /api/produk
```

**Query Parameters:**
- `kategori` (string) - Filter by category
- `cari` (string) - Search keyword
- `harga_min` (number) - Minimum price
- `harga_max` (number) - Maximum price

**Example:**
```
GET /api/produk?kategori=Keramik&harga_min=50000&harga_max=200000
```

**Response:**
```json
[
  {
    "id": "1",
    "nama": "Keramik Lantai Premium 60x60",
    "kategori": "Keramik",
    "harga": 85000,
    "hargaAsli": 120000,
    "stok": 50,
    "rating": 4.8,
    "deskripsi": "...",
    "gambar": "...",
    "spesifikasi": { ... }
  }
]
```

---

#### Get Produk by ID
```
GET /api/produk/:id
```

**Example:**
```
GET /api/produk/1
```

**Response:**
```json
{
  "id": "1",
  "nama": "Keramik Lantai Premium 60x60",
  ...
}
```

---

#### Get Kategori
```
GET /api/kategori
```

**Response:**
```json
[
  "Keramik",
  "Cat & Coating",
  "Besi & Baja",
  ...
]
```

---

### 2. KERANJANG (CART)

#### Get Keranjang User
```
GET /api/keranjang/:userId
```

**Example:**
```
GET /api/keranjang/user_12345
```

**Response:**
```json
[
  {
    "id": "item-001",
    "productId": "1",
    "quantity": 2,
    "productDetails": {
      "id": "1",
      "nama": "Keramik Lantai Premium 60x60",
      "harga": 85000,
      ...
    }
  }
]
```

---

#### Add ke Keranjang
```
POST /api/keranjang/:userId
Content-Type: application/json
```

**Body:**
```json
{
  "productId": "1",
  "quantity": 1
}
```

**Response:**
```json
{
  "success": true,
  "message": "Produk ditambahkan ke keranjang"
}
```

---

#### Update Item Keranjang
```
PUT /api/keranjang/:userId/:itemId
Content-Type: application/json
```

**Body:**
```json
{
  "quantity": 3
}
```

**Response:**
```json
{
  "success": true
}
```

---

#### Remove Item dari Keranjang
```
DELETE /api/keranjang/:userId/:itemId
```

**Response:**
```json
{
  "success": true
}
```

---

### 3. ORDER

#### Create Order
```
POST /api/order
Content-Type: application/json
```

**Body:**
```json
{
  "userId": "user_12345",
  "items": [ ... ],
  "totalPrice": 1250000,
  "customerName": "Ahmad Wijaya",
  "customerEmail": "ahmad@example.com",
  "customerPhone": "+62 812 3456 7890",
  "address": "Jl. Bangunan No. 123",
  "city": "Jakarta Utara",
  "postalCode": "14240",
  "paymentMethod": "transfer-bank"
}
```

**Response:**
```json
{
  "success": true,
  "orderId": "ORD-2024-001",
  "order": { ... }
}
```

---

#### Get Orders by User
```
GET /api/order/:userId
```

**Response:**
```json
[
  {
    "id": "ORD-2024-001",
    "userId": "user_12345",
    "items": [ ... ],
    "totalPrice": 1250000,
    "status": "pending",
    "createdAt": "2024-06-15T10:30:00.000Z",
    ...
  }
]
```

---

#### Get Order Detail
```
GET /api/order/:userId/:orderId
```

**Response:**
```json
{
  "id": "ORD-2024-001",
  "userId": "user_12345",
  "items": [ ... ],
  "totalPrice": 1250000,
  "status": "pending",
  ...
}
```

---

### 4. CONTACT

#### Submit Contact Form
```
POST /api/contact
Content-Type: application/json
```

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Pertanyaan tentang produk",
  "message": "Saya ingin bertanya tentang..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Pesan berhasil dikirim"
}
```

---

## Response Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request berhasil |
| 201 | Created - Resource berhasil dibuat |
| 404 | Not Found - Resource tidak ditemukan |
| 400 | Bad Request - Request tidak valid |
| 500 | Server Error - Error di server |

---

## Error Response

```json
{
  "error": "Produk tidak ditemukan"
}
```

---

## Examples dengan cURL

### Get Semua Produk
```bash
curl http://localhost:3000/api/produk
```

### Filter Produk
```bash
curl "http://localhost:3000/api/produk?kategori=Keramik&harga_max=100000"
```

### Add ke Cart
```bash
curl -X POST http://localhost:3000/api/keranjang/user_12345 \
  -H "Content-Type: application/json" \
  -d '{"productId":"1","quantity":1}'
```

### Create Order
```bash
curl -X POST http://localhost:3000/api/order \
  -H "Content-Type: application/json" \
  -d '{
    "userId":"user_12345",
    "items":[],
    "totalPrice":1250000,
    "customerName":"Ahmad",
    "customerEmail":"ahmad@example.com",
    "customerPhone":"+62812",
    "address":"Jl. Test",
    "city":"Jakarta",
    "postalCode":"12345",
    "paymentMethod":"transfer-bank"
  }'
```

---

## Rate Limiting
Tidak ada rate limiting di versi demo ini.

---

## Pagination
Tidak ada pagination di versi demo ini.

---

## Notes
- `userId` disimpan di localStorage dan di-generate secara otomatis
- Data disimpan dalam memori, tidak persist
- Untuk production, gunakan database real

---

Dokumentasi lengkap tersedia di README.md
