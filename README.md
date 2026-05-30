<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2B1B12,50:C89F65,100:F5E6D3&height=220&section=header&text=KopiKita&fontSize=55&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Modern%20Coffee%20Shop%20Website%20with%20React&descAlignY=58&descSize=17" />

<br>

<img src="https://readme-typing-svg.herokuapp.com?font=Poppins&weight=700&size=26&duration=3000&pause=800&color=C89F65&center=true&vCenter=true&width=700&lines=Welcome+to+KopiKita;Modern+Coffee+Shop+Website;React+%2B+Vite+Frontend+Project;Order+Coffee+via+WhatsApp" />

<br><br>

![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS](https://img.shields.io/badge/CSS3-Modern%20UI-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![WhatsApp](https://img.shields.io/badge/Checkout-WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)

</div>

---

# ☕ KopiKita

**KopiKita** adalah website warung kopi modern berbasis **React + Vite** yang dibuat untuk menampilkan menu kopi, snack, keranjang pesanan, dan checkout langsung melalui WhatsApp.

Project ini cocok untuk belajar dasar-dasar React seperti **component rendering**, **state management**, **filter data**, **localStorage**, dan **event handling**.

---

## ✨ Preview Concept

<div align="center">

<img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80" width="90%" style="border-radius:20px;" />

</div>

---

## 🚀 Fitur Utama

✅ Landing page coffee shop modern  
✅ Daftar menu kopi, non-coffee, dan snack  
✅ Filter menu berdasarkan kategori  
✅ Search menu  
✅ Tambah menu ke keranjang  
✅ Tambah dan kurangi jumlah pesanan  
✅ Hapus item dari keranjang  
✅ Kosongkan keranjang  
✅ Data keranjang tersimpan di localStorage  
✅ Form data pembeli  
✅ Checkout langsung ke WhatsApp  
✅ Notifikasi saat item ditambahkan  
✅ Responsive untuk laptop dan HP  

---

## 🧭 Halaman / Section

| Section | Keterangan |
|---|---|
| Home | Hero utama website KopiKita |
| Menu | Daftar menu kopi dan snack |
| Keranjang | Pesanan user sebelum checkout |
| Tentang | Informasi singkat tentang KopiKita |
| Kontak | Lokasi, WhatsApp, dan jam buka |

---

## 🛠️ Teknologi yang Digunakan

| Teknologi | Fungsi |
|---|---|
| React | Library frontend |
| Vite | Development server dan build tool |
| JavaScript | Logic aplikasi |
| CSS3 | Styling dan responsive layout |
| LocalStorage | Menyimpan keranjang sementara |
| WhatsApp API Link | Checkout pesanan ke WhatsApp |

---

## 📁 Struktur Project

```bash
kopikita-react/
│
├── public/
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── assets/
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Cara Menjalankan Project

### 1. Clone Repository

```bash
git clone https://github.com/afrinoer12/kopikita-react.git
```

### 2. Masuk ke Folder Project

```bash
cd kopikita-react
```

### 3. Install Dependency

```bash
npm install
```

### 4. Jalankan Project

```bash
npm run dev
```

Buka browser:

```text
http://localhost:5173
```

---

## 📦 Build Project

Untuk membuat versi production:

```bash
npm run build
```

Folder hasil build akan muncul di:

```text
dist/
```

Untuk preview hasil build:

```bash
npm run preview
```

---

## 🛒 Fitur Keranjang

Keranjang KopiKita memiliki fitur:

```text
Tambah produk
Tambah jumlah produk
Kurangi jumlah produk
Hapus produk
Kosongkan keranjang
Simpan otomatis ke localStorage
```

Jadi ketika halaman di-refresh, isi keranjang tetap tersimpan.

---

## 📲 Checkout WhatsApp

Saat user checkout, data pesanan akan dikirim otomatis ke WhatsApp admin.

Data yang dikirim:

```text
Nama pembeli
Nomor WhatsApp pembeli
Daftar pesanan
Jumlah item
Total harga
Catatan pesanan
```

Contoh format pesanan:

```text
Halo KopiKita, saya ingin pesan:

Nama: Afrizal Noer
No WhatsApp: 08xxxxxxxxxx

Pesanan:
1. Kopi Susu Aren x2 = Rp36.000
2. Kentang Goreng x1 = Rp15.000

Total Item: 3
Total Harga: Rp51.000

Catatan:
Jangan terlalu manis
```

---

## 🎨 Konsep Desain

Website ini menggunakan konsep **warm coffee modern** dengan warna coklat, cream, dan caramel.

| Warna | Kode |
|---|---|
| Dark Brown | `#2B1B12` |
| Coffee Brown | `#6F4E37` |
| Caramel | `#C89F65` |
| Cream | `#F5E6D3` |
| Soft Background | `#FFFAF3` |

---

## 📌 Menu Contoh

| Menu | Kategori | Harga |
|---|---|---|
| Kopi Susu Aren | Coffee | Rp18.000 |
| Cappuccino | Coffee | Rp22.000 |
| Americano | Coffee | Rp17.000 |
| Matcha Latte | Non Coffee | Rp20.000 |
| Roti Bakar Coklat | Snack | Rp16.000 |
| Kentang Goreng | Snack | Rp15.000 |

---

## 🌱 Tujuan Project

Project ini dibuat untuk belajar:

- React basic
- State management dengan `useState`
- Filter data dengan `useMemo`
- Menyimpan data ke `localStorage`
- Membuat cart system
- Membuat checkout via WhatsApp
- Membuat UI responsive
- Deploy frontend ke Vercel

---

## 🔮 Rencana Pengembangan

| Fitur | Status |
|---|---|
| Landing Page | ✅ Selesai |
| Menu List | ✅ Selesai |
| Filter Kategori | ✅ Selesai |
| Search Menu | ✅ Selesai |
| Keranjang | ✅ Selesai |
| Checkout WhatsApp | ✅ Selesai |
| Dark Mode | 🔄 Pengembangan |
| Backend Database | 🔄 Rencana |
| Admin Dashboard | 🔄 Rencana |
| Login Admin | 🔄 Rencana |

---

## 👨‍💻 Developer

<div align="center">

### Afrizal Noer

[![GitHub](https://img.shields.io/badge/GitHub-afrinoer12-181717?style=for-the-badge&logo=github)](https://github.com/afrinoer12)
[![Email](https://img.shields.io/badge/Email-afrinoer12%40gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:afrinoer12@gmail.com)

</div>

---

## ⭐ Support

Kalau project ini bermanfaat, jangan lupa beri bintang di repository ini.

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2B1B12,50:C89F65,100:F5E6D3&height=120&section=footer" />

</div>
