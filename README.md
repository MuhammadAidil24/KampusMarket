# KampusMarket

Aplikasi marketplace jual-beli barang bekas mahasiswa, dibangun sebagai proyek UAS Praktikum Pemrograman Mobile — React Native & Expo.

**Program Studi Teknik Informatika — Fakultas Teknik — Universitas Islam Riau**

---

## Data Diri Mahasiswa

| Nama | NIM | Kontribusi |
|---|---|---|
| [Muhammad Aidil] | [233510325] | Fullstack |


---

## Deskripsi Aplikasi

KampusMarket adalah MVP aplikasi marketplace yang memungkinkan mahasiswa untuk menjelajahi, mencari, dan membeli barang bekas dari sesama mahasiswa. Data produk diambil dari [DummyJSON API](https://dummyjson.com/products), dan proses login disimulasikan menggunakan endpoint autentikasi DummyJSON.

Desain visual aplikasi mengusung gaya **"Organic / Natural"** — warna earthy (moss green, terracotta, sand), bentuk lembut, dan tipografi hangat (Fraunces & Nunito).

---

## Fitur yang Diimplementasikan

- [x] **Layout (Flexbox)** — 3 halaman utama (Login, Katalog, Detail Produk), responsif di berbagai ukuran layar
- [x] **Komponen Reusable** — `Button`, `InputField`, `ProductCard` dipakai berulang di seluruh halaman
- [x] **Lists** — `FlatList` untuk katalog produk dan daftar keranjang
- [x] **State & Hooks** — Pencarian & filter kategori real-time (`useMemo`), Context API untuk Auth & Cart
- [x] **Form** — Halaman Login & Register dengan validasi (email, panjang password, kelengkapan nama)
- [x] **Navigasi** — Tab bar (Home, Keranjang, Profil), wajib login sebelum akses menu utama, navigasi ke Detail Produk
- [x] **API** — Data produk & login dari DummyJSON, dengan status loading / success / error yang jelas

---

## Tech Stack

- **Framework:** React Native + Expo (Expo Router — file-based routing)
- **Bahasa:** TypeScript
- **State Management:** React Context API (`useContext`, `useState`)
- **Navigasi:** `expo-router` (Stack + Bottom Tabs)
- **Icon:** `@expo/vector-icons` (Feather)
- **Font:** Fraunces & Nunito (`@expo-google-fonts`)
- **API:** [DummyJSON](https://dummyjson.com/) — endpoint `/products` dan `/auth/login`

---

## Cara Menjalankan

1. Clone repository ini:
   ```bash
   git clone <URL_REPO_INI>
   cd KampusMarket
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Jalankan development server:
   ```bash
   npx expo start
   ```

4. Scan QR code dengan aplikasi **Expo Go** (Android/iOS), atau tekan `w` untuk membuka di browser.

### Kredensial Login (simulasi DummyJSON)

Karena login memakai endpoint sungguhan `dummyjson.com/auth/login`, gunakan akun contoh berikut untuk masuk:

```
Username: emilys
Password: emilyspass
```

Atau bisa juga melalui halaman **Daftar Akun** untuk membuat akun simulasi baru.

---

## Struktur Folder Utama

```
app/
├── _layout.tsx           # Root layout: font loading, theme, Auth & Cart provider
├── index.tsx             # Gerbang pengecekan status login
├── login.tsx             # Halaman Login
├── register.tsx          # Halaman Daftar Akun
├── (tabs)/
│   ├── _layout.tsx       # Tab bar: Home, Keranjang, Profil
│   ├── home.tsx          # Katalog produk + search + filter kategori
│   ├── cart.tsx          # Keranjang
│   └── profile.tsx       # Profil + logout
└── product/
    └── [id].tsx          # Detail Produk (dynamic route)

components/ui/            # Button, InputField, ProductCard (reusable)
context/                  # AuthContext, CartContext (state global)
lib/api/                  # Fungsi fetch ke DummyJSON
constants/theme.ts        # Design tokens (warna, radius, shadow, font)
types/product.ts          # TypeScript interface data produk
```

---

## Video Demo

[Tautan video demo di sini — YouTube/Google Drive]

---

## Repository

[Tautan GitHub repository di sini]

---

## Catatan Pengembangan

- Data keranjang bersifat sementara (in-memory), akan reset saat aplikasi ditutup — sesuai cakupan MVP yang tidak memerlukan backend sendiri.
- Fitur "Chat Penjual" pada halaman Detail Produk merupakan placeholder untuk pengembangan lebih lanjut.
- Aplikasi hanya mendukung light mode, sesuai dengan satu palet warna pada design system yang digunakan.
