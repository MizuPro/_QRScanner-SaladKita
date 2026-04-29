# Planning Implementasi Website QR Code Scanner Salad Kita

> Dokumen ini memecah seluruh konsep website menjadi fase-fase kecil yang dapat dikerjakan secara bertahap. Setiap fase dirancang agar fokus dan tidak terlalu banyak hal yang dikerjakan sekaligus.

---

## Struktur Project (Monorepo)

Frontend dan backend berada dalam **satu repository** yang sama dengan struktur monorepo berikut:

```
_QRScanner-SaladKita/               ← Root repository
│
├── frontend/                        ← Aplikasi React + Vite
│   ├── public/                      ← Aset statis (favicon, manifest, dll)
│   ├── src/
│   │   ├── assets/                  ← Gambar, ikon, font lokal
│   │   ├── components/              ← Komponen UI yang reusable
│   │   │   ├── common/              ← Button, Input, Modal, Card, dll
│   │   │   ├── layout/              ← Sidebar, Header, Footer
│   │   │   └── features/            ← Komponen per fitur (QRScanner, NutritionCard, dll)
│   │   ├── hooks/                   ← Custom React hooks
│   │   ├── layouts/                 ← Layout halaman (AdminLayout, PublicLayout)
│   │   ├── pages/                   ← Halaman berdasarkan route
│   │   │   ├── admin/               ← Halaman dashboard admin
│   │   │   └── public/              ← Halaman publik (scan, detail produk, dll)
│   │   ├── services/                ← Fungsi pemanggilan API (axios)
│   │   ├── store/                   ← State management (Zustand / Context)
│   │   ├── utils/                   ← Helper functions
│   │   ├── App.jsx                  ← Root component + routing
│   │   └── main.jsx                 ← Entry point
│   ├── .env                         ← Environment variables frontend
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
├── backend/                         ← API Server Node.js + Express
│   ├── src/
│   │   ├── config/                  ← Konfigurasi (database, env, cors)
│   │   ├── controllers/             ← Logic handler per resource
│   │   ├── middlewares/             ← Auth, role, error handler, rate limiter
│   │   ├── models/                  ← (Opsional) helper query Prisma
│   │   ├── routes/                  ← Definisi endpoint API
│   │   ├── services/                ← Business logic (kalkulasi nutrisi, generate QR, dll)
│   │   └── utils/                   ← Helper functions backend
│   ├── prisma/
│   │   ├── schema.prisma            ← Definisi skema database
│   │   ├── migrations/              ← File migrasi database
│   │   └── seed.js                  ← Data dummy untuk development
│   ├── .env                         ← Environment variables backend (DB, JWT, dll)
│   ├── app.js                       ← Setup Express app
│   ├── server.js                    ← Entry point server
│   └── package.json
│
├── gambar-ui/                       ← Referensi desain UI
├── .agents/                         ← Konfigurasi agent AI
├── planning-implementasi.md         ← Dokumen ini
├── konsep-website.md                ← Dokumen konsep website
└── README.md                        ← Dokumentasi project utama
```

### Catatan Struktur:
- **Tidak ada `package.json` di root** — setiap subfolder (`frontend/` & `backend/`) punya dependency sendiri
- **Port yang digunakan:**
  - Frontend: `http://localhost:5173` (Vite default)
  - Backend: `http://localhost:3000`
- **Frontend memanggil Backend** via environment variable `VITE_API_URL=http://localhost:3000/api`

---

## Fase 1 — Setup Project & Fondasi

**Durasi estimasi:** 2–3 hari  
**Tujuan:** Menyiapkan seluruh fondasi project agar siap untuk development.

### Task yang dikerjakan:

1. **Inisialisasi Project Frontend**
   - Buat project React + Vite
   - Install Tailwind CSS dan konfigurasi
   - Setup struktur folder: `pages/`, `components/`, `layouts/`, `utils/`, `hooks/`, `services/`, `assets/`
   - Setup React Router untuk routing halaman

2. **Inisialisasi Project Backend**
   - Buat project Node.js + Express
   - Setup struktur folder: `routes/`, `controllers/`, `models/`, `middlewares/`, `utils/`, `config/`
   - Setup CORS, body-parser, dan middleware dasar
   - Setup environment variables (.env)

3. **Setup Database**
   - Buat database SQLite lokal (menggunakan file .db)
   - Setup koneksi database dari backend (menggunakan Prisma ORM)
   - Buat file konfigurasi database

4. **Setup Development Tools**
   - Konfigurasi ESLint & Prettier
   - Setup Git repository dan .gitignore
   - Buat README.md dasar project

### Output fase ini:
- Project frontend berjalan di localhost
- Project backend berjalan di localhost
- Database terhubung
- Git repository siap

---

## Fase 2 — Skema Database & Migrasi

**Durasi estimasi:** 2–3 hari  
**Tujuan:** Membuat seluruh tabel database yang dibutuhkan untuk MVP.

### Task yang dikerjakan:

1. **Buat Tabel `users`**
   - id, nama, email, password (hashed), role (admin/staff/nutritionist/owner), created_at, updated_at
   - Role: `admin`, `staff_operasional`, `ahli_gizi`, `owner`

2. **Buat Tabel `menu`**
   - id_menu, nama_menu, deskripsi, kategori, harga, foto_produk, status_menu (aktif/nonaktif), created_at, updated_at

3. **Buat Tabel `bahan`**
   - id_bahan, nama_bahan, kategori_bahan, satuan, kalori_per_satuan, protein_per_satuan, karbohidrat_per_satuan, lemak_per_satuan, serat_per_satuan, gula_per_satuan, sodium_per_satuan, alergen, sumber_bahan, updated_at

4. **Buat Tabel `komposisi_menu`**
   - id_komposisi, id_menu (FK), id_bahan (FK), jumlah, satuan

5. **Buat Tabel `batch_produksi`**
   - id_batch, kode_batch, id_menu (FK), tanggal_produksi, jam_produksi, jumlah_produk, pic_produksi, status_quality_control, catatan_qc

6. **Buat Tabel `qr_codes`**
   - id_qr, kode_qr, id_menu (FK), id_batch (FK), url_qr, status_qr (aktif/nonaktif/expired/draft), tanggal_generate, expired_at, created_by (FK)

7. **Buat Tabel `feedback`**
   - id_feedback, id_qr (FK), rating_rasa, rating_kesegaran, rating_porsi, rating_informasi_nutrisi, komentar, created_at

8. **Buat Tabel `scan_logs`**
   - id_scan, id_qr (FK), waktu_scan, device_type, browser, lokasi_umum, referrer

9. **Jalankan migrasi & seed data dummy**
   - Seed 3–5 menu contoh, 10–15 bahan dasar, komposisi menu, 1 admin default

### Output fase ini:
- Semua tabel database terbuat dengan relasi yang benar
- Data dummy tersedia untuk testing

---

## Fase 3 — Autentikasi & Dashboard Admin (Layout)

**Durasi estimasi:** 3–4 hari  
**Tujuan:** Membuat sistem login admin dan layout dasar dashboard.

### Task yang dikerjakan:

1. **Backend — Autentikasi**
   - `POST /api/auth/login` — login admin
   - `POST /api/auth/register` — register user (admin only)
   - `GET /api/auth/me` — data user yang login
   - Implementasi JWT (access token & refresh token)
   - Middleware `authMiddleware` dan `roleMiddleware`

2. **Frontend — Halaman Login**
   - Form login (email + password)
   - Integrasi API login, simpan token
   - Redirect ke dashboard, error handling

3. **Frontend — Layout Dashboard Admin**
   - Sidebar navigasi + header + content area
   - Menu sidebar: Dashboard, Menu, Bahan, Batch, QR Code, Feedback, Analytics
   - Header: info user, tombol logout
   - Halaman Dashboard placeholder
   - Protected route (redirect ke login jika belum auth)

### Output fase ini:
- Admin bisa login dan logout
- Layout dashboard lengkap dengan navigasi
- Route terproteksi berdasarkan autentikasi

---

## Fase 4 — CRUD Menu & Bahan Baku (Admin)

**Durasi estimasi:** 4–5 hari  
**Tujuan:** Admin dapat mengelola data menu dan bahan baku.

### Task yang dikerjakan:

1. **Backend — API Menu**
   - `GET /api/menu` — daftar menu (pagination & filter)
   - `GET /api/menu/:id` — detail menu + komposisi + total nutrisi
   - `POST /api/menu` — tambah menu
   - `PUT /api/menu/:id` — edit menu
   - `DELETE /api/menu/:id` — hapus menu (soft delete)
   - `POST /api/menu/:id/komposisi` — tambah/update komposisi bahan
   - Logika kalkulasi otomatis total nutrisi

2. **Backend — API Bahan Baku**
   - `GET /api/bahan` — daftar bahan (pagination & search)
   - `GET /api/bahan/:id` — detail bahan
   - `POST /api/bahan` — tambah bahan
   - `PUT /api/bahan/:id` — edit bahan
   - `DELETE /api/bahan/:id` — hapus bahan (soft delete)

3. **Frontend — Halaman Manajemen Menu**
   - Tabel daftar menu (nama, kategori, harga, status, kalori)
   - Form tambah/edit menu + komposisi bahan
   - Preview nutrisi otomatis, tombol edit & hapus

4. **Frontend — Halaman Manajemen Bahan Baku**
   - Tabel daftar bahan, form tambah/edit, search & filter

5. **Upload Foto Produk**
   - Setup storage lokal menggunakan `multer`, endpoint upload, integrasi di form menu

### Output fase ini:
- Admin bisa CRUD menu dengan komposisi dan kalkulasi nutrisi otomatis
- Admin bisa CRUD bahan baku
- Foto produk bisa diupload

---

## Fase 5 — Batch Produksi & Generator QR Code

**Durasi estimasi:** 4–5 hari  
**Tujuan:** Admin dapat membuat batch produksi dan generate QR Code.

### Task yang dikerjakan:

1. **Backend — API Batch Produksi**
   - CRUD batch: `GET`, `POST`, `PUT`, `DELETE` `/api/batch`
   - Detail batch beserta QR yang terhubung

2. **Backend — API QR Code**
   - `POST /api/qr/generate` — generate QR (kode unik `SK-BOWL-2026-XXXX`, URL, gambar)
   - `GET /api/qr` — daftar QR (filter status)
   - `PUT /api/qr/:id/status` — update status QR
   - `GET /api/qr/:id/download` — download gambar QR

3. **Frontend — Halaman Batch Produksi**
   - Tabel batch, form buat batch, detail + daftar QR, update status QC

4. **Frontend — Halaman QR Code Generator**
   - Pilih batch → generate QR → preview → download (PNG/SVG)
   - Riwayat QR Code dengan filter status

5. **Library:** `qrcode` (npm) untuk generate di backend

### Output fase ini:
- Admin bisa membuat batch dan generate QR Code
- QR bisa didownload dan di-preview sebelum cetak

---

## Fase 6 — Halaman Publik: Scan QR & Detail Produk

**Durasi estimasi:** 4–5 hari  
**Tujuan:** Pelanggan bisa scan QR Code dan melihat informasi nutrisi.

### Task yang dikerjakan:

1. **Backend — API Publik Scan**
   - `GET /api/scan/:kode_qr` — detail produk dari QR (validasi aktif/expired, catat scan log)

2. **Frontend — Halaman Home (Landing Page)**
   - Hero section, tombol "Scan QR Code", penjelasan cara kerja
   - Desain mobile-first, warna hijau segar

3. **Frontend — Halaman Scan QR Code**
   - Kamera browser via `html5-qrcode`
   - Input kode manual sebagai alternatif
   - Redirect ke detail produk setelah scan berhasil
   - Error handling user-friendly

4. **Frontend — Halaman Detail Produk (Nutrisi)**
   - Nama + foto, card kalori besar, card makronutrisi
   - Chart proporsi nutrisi, daftar bahan, badge alergen
   - Label kategori, info batch & kesegaran
   - Desain mobile-first, info utama muncul < 3 detik

5. **Styling & UX**
   - Warna hijau/putih/segar, tombol besar, loading skeleton, animasi transisi

### Output fase ini:
- Pelanggan bisa scan QR dan lihat nutrisi lengkap
- Tampilan mobile-friendly dan cepat
- Scan log tercatat

---

## Fase 7 — Feedback Pelanggan & Lokasi Food Truck

**Durasi estimasi:** 3–4 hari  
**Tujuan:** Feedback pelanggan dan informasi lokasi food truck.

### Task yang dikerjakan:

1. **Backend — API Feedback**
   - `POST /api/feedback` — kirim feedback (rating 1–5 + komentar, rate limiting)
   - `GET /api/feedback` — daftar feedback (admin, pagination)
   - `GET /api/feedback/stats` — statistik rating

2. **Frontend — Form Feedback**
   - Rating bintang per kategori, komentar, tombol laporkan masalah
   - Tanpa login, konfirmasi sukses

3. **Backend — API Lokasi Food Truck**
   - Tabel `lokasi_food_truck` (nama, alamat, lat/lng, jadwal, status)
   - CRUD endpoint untuk lokasi

4. **Frontend — Halaman Lokasi (Publik)**
   - Daftar lokasi hari ini, jadwal shift, status, link Google Maps

5. **Frontend — Manajemen di Dashboard Admin**
   - Kelola lokasi food truck dan lihat/filter feedback

### Output fase ini:
- Feedback berfungsi tanpa login
- Lokasi food truck tampil untuk pelanggan
- Admin bisa kelola keduanya

---

## Fase 8 — Scan Analytics & Dashboard Ringkasan

**Durasi estimasi:** 3–4 hari  
**Tujuan:** Analytics scan dan dashboard ringkasan dengan data real.

### Task yang dikerjakan:

1. **Backend — API Analytics**
   - Ringkasan scan (hari/minggu/bulan), scan per menu, per hari, per jam, device stats, feedback summary

2. **Frontend — Halaman Analytics (Admin)**
   - Card ringkasan, chart tren scan, top menu, distribusi device & jam
   - Filter range tanggal

3. **Frontend — Dashboard Update**
   - Data real: total menu, scan hari ini, feedback baru, batch aktif, rata-rata rating
   - Quick links dan notifikasi

4. **Library:** `recharts` atau `chart.js` untuk chart

### Output fase ini:
- Analytics visual lengkap
- Dashboard menampilkan data real

---

## Fase 9 — PWA, Optimasi & Keamanan

**Durasi estimasi:** 3–4 hari  
**Tujuan:** PWA support, optimasi performa, dan keamanan.

### Task yang dikerjakan:

1. **PWA** — Service worker, manifest.json, offline fallback, "Add to Home Screen"
2. **Optimasi** — Lazy loading, optimasi gambar, skeleton screen, caching
3. **Keamanan** — Validasi input, sanitasi XSS, rate limiting, helmet.js, HTTPS
4. **SEO** — Title/meta tags, Open Graph, favicon, sitemap, robots.txt
5. **Error Handling** — Global handler, error boundary, logging, halaman 404

### Output fase ini:
- PWA bisa di-install, performa optimal, keamanan terjaga, SEO dasar

---

## Fase 10 — Testing, Deployment & Dokumentasi

**Durasi estimasi:** 3–5 hari  
**Tujuan:** Testing, deploy production, dan dokumentasi.

### Task yang dikerjakan:

1. **Testing Backend** — Unit test nutrisi & QR, integration test API
2. **Testing Frontend** — Test scan dari berbagai HP, responsive, alur lengkap, cross-browser
3. **Deploy Frontend** — Build, deploy Vercel, domain, env vars
4. **Deploy Backend** — Railway/Render, database production, migrasi, backup
5. **Dokumentasi** — README, API docs (Swagger), panduan admin, panduan pelanggan
6. **Seed Data Production** — Input data real menu, bahan, komposisi, QR pertama

### Output fase ini:
- Website live dan bisa diakses publik
- Semua fitur MVP terverifikasi
- Dokumentasi lengkap

---

## Ringkasan Fase

| Fase | Fokus | Estimasi |
|------|-------|----------|
| 1 | Setup Project & Fondasi | 2–3 hari |
| 2 | Skema Database & Migrasi | 2–3 hari |
| 3 | Autentikasi & Layout Dashboard | 3–4 hari |
| 4 | CRUD Menu & Bahan Baku | 4–5 hari |
| 5 | Batch Produksi & QR Code Generator | 4–5 hari |
| 6 | Halaman Publik: Scan & Detail Produk | 4–5 hari |
| 7 | Login Pelanggan & Profil | 3–4 hari |
| 8 | Program Loyalitas & Pengembalian Wadah | 4–5 hari |
| 9 | Custom Bowl & Pemesanan Online | 5–7 hari |
| 10 | Feedback & Lokasi Food Truck | 3–4 hari |
| 11 | Scan Analytics & Dashboard Ringkasan | 3–4 hari |
| 12 | PWA, Optimasi & Keamanan | 3–4 hari |
| 13 | Testing, Deployment & Dokumentasi | 3–5 hari |
| **Total** | **MVP Lengkap** | **~41–55 hari** |

---

## Fase Lanjutan (Post-MVP)

| Fase | Fitur | Prioritas |
|------|-------|-----------|
| 14 | Pembayaran Digital (Midtrans) | High |
| 15 | Rekomendasi Menu Personal | Medium |
| 16 | Integrasi WhatsApp Notifikasi | Medium |
| 17 | Integrasi Google Maps Interaktif | Low |
| 18 | Halaman Edukasi Nutrisi | Low |
| 19 | Export Laporan Operasional | Medium |
| 20 | Analytics Lanjutan | Low |

---

## Fase 11 — Login Pelanggan & Profil

**Prioritas:** Medium  
**Durasi estimasi:** 3–4 hari  
**Tujuan:** Pelanggan bisa membuat akun, login, dan mengelola profil pribadi mereka.

### Task yang dikerjakan:

1. **Backend — API Autentikasi Pelanggan**
   - `POST /api/customer/register` — registrasi dengan email/password
   - `POST /api/customer/login` — login pelanggan, return JWT
   - `POST /api/customer/logout` — invalidasi token
   - `GET /api/customer/me` — data profil pelanggan
   - `PUT /api/customer/me` — update profil (nama, foto, preferensi)
   - Tabel `customers`: id, nama, email, password, foto_profil, preferensi_diet, alergen_personal, created_at
   - Middleware auth khusus pelanggan

2. **Backend — Riwayat Scan Pelanggan**
   - Relasi `scan_logs` ke `customers` (opsional, jika login saat scan)
   - `GET /api/customer/scan-history` — riwayat produk yang pernah di-scan

3. **Frontend — Halaman Register & Login Pelanggan**
   - Form registrasi (nama, email, password, konfirmasi password)
   - Form login (email + password)
   - Opsi "Lanjut tanpa login" tetap tersedia
   - OAuth opsional: Google Sign-In (gunakan `@react-oauth/google`)

4. **Frontend — Halaman Profil Pelanggan**
   - Foto profil, nama, email
   - Preferensi diet (vegetarian, vegan, bebas gluten, dll)
   - Daftar alergen personal
   - Riwayat scan produk

5. **Frontend — Integrasi Auth ke Halaman Publik**
   - Tampil tombol "Login" / avatar jika sudah login di header
   - Scan log otomatis terasosiasi jika pelanggan sedang login

### Output fase ini:
- Pelanggan bisa register & login
- Profil dan preferensi diet tersimpan
- Riwayat scan tersedia per akun

---

## Fase 12 — Program Loyalitas Pengembalian Wadah

**Prioritas:** Medium  
**Durasi estimasi:** 4–5 hari  
**Tujuan:** Sistem poin dan reward untuk pelanggan yang mengembalikan wadah/kemasan.

### Task yang dikerjakan:

1. **Backend — Skema Loyalitas**
   - Tabel `loyalty_points`: id, id_customer (FK), poin, jenis (earn/redeem), keterangan, created_at
   - Tabel `wadah_return_log`: id, id_customer (FK), jumlah_wadah, poin_didapat, tanggal, dicatat_oleh (FK staff)
   - Konfigurasi: 1 wadah = X poin (bisa disetting admin)

2. **Backend — API Loyalitas**
   - `POST /api/loyalty/return` — catat pengembalian wadah (oleh staff)
   - `GET /api/loyalty/points` — total poin pelanggan
   - `GET /api/loyalty/history` — riwayat poin
   - `POST /api/loyalty/redeem` — tukar poin dengan reward
   - `GET /api/loyalty/rewards` — daftar reward yang tersedia

3. **Backend — API Reward**
   - Tabel `rewards`: id, nama_reward, deskripsi, poin_diperlukan, stok, status
   - CRUD reward (admin)

4. **Frontend — Dashboard Loyalitas Pelanggan**
   - Total poin dengan animasi counter
   - Progress bar menuju reward berikutnya
   - Riwayat earn & redeem poin
   - Katalog reward yang bisa ditukar

5. **Frontend — Manajemen Loyalitas (Admin)**
   - Catat pengembalian wadah per pelanggan (scan QR atau cari nama)
   - Kelola daftar reward
   - Laporan poin yang beredar

### Output fase ini:
- Sistem poin pengembalian wadah berjalan
- Pelanggan bisa tukar poin dengan reward
- Admin bisa kelola dan monitor program loyalitas

---

## Fase 13 — Pemesanan Online

**Prioritas:** High  
**Durasi estimasi:** 6–8 hari  
**Tujuan:** Pelanggan bisa memesan menu secara online untuk pickup di food truck.

### Task yang dikerjakan:

1. **Backend — Skema Pemesanan**
   - Tabel `orders`: id, id_customer (FK), kode_order, status_order, total_harga, metode_pembayaran, catatan, pickup_time, id_lokasi (FK), created_at
   - Tabel `order_items`: id, id_order (FK), id_menu (FK), jumlah, harga_satuan, catatan_item
   - Status order: `pending`, `confirmed`, `preparing`, `ready`, `completed`, `cancelled`

2. **Backend — API Pemesanan**
   - `POST /api/orders` — buat order baru
   - `GET /api/orders` — daftar order (admin: semua, pelanggan: miliknya)
   - `GET /api/orders/:id` — detail order
   - `PUT /api/orders/:id/status` — update status (admin/staff)
   - `DELETE /api/orders/:id` — cancel order (pelanggan, sebelum confirmed)

3. **Frontend — Halaman Menu & Keranjang (Pelanggan)**
   - Daftar menu dengan foto, harga, kalori
   - Tambah ke keranjang, pilih jumlah & catatan
   - Keranjang belanja dengan subtotal

4. **Frontend — Checkout**
   - Pilih lokasi pickup & jam pickup
   - Isi catatan pesanan
   - Review order sebelum konfirmasi
   - Halaman konfirmasi order + kode order

5. **Frontend — Tracking Order (Pelanggan)**
   - Status order real-time (polling/WebSocket)
   - Notifikasi saat order ready untuk diambil

6. **Frontend — Manajemen Order (Admin/Staff)**
   - Daftar order masuk dengan filter status
   - Update status order
   - Antrian order harian

### Output fase ini:
- Pelanggan bisa pesan menu online
- Staff bisa kelola dan update status order
- Pelanggan bisa tracking pesanannya

---

## Fase 14 — Pembayaran Digital

**Prioritas:** High  
**Durasi estimasi:** 4–5 hari  
**Tujuan:** Integrasi payment gateway untuk pembayaran order online.

### Task yang dikerjakan:

1. **Backend — Integrasi Payment Gateway**
   - Gunakan **Midtrans** (Snap API) sebagai payment gateway
   - Install: `midtrans-client` (npm)
   - `POST /api/payment/create` — buat transaksi, return Snap token
   - `POST /api/payment/webhook` — handle notifikasi pembayaran dari Midtrans
   - Tabel `payments`: id, id_order (FK), snap_token, payment_type, status, amount, paid_at

2. **Backend — Logika Pembayaran**
   - Update status order otomatis saat pembayaran berhasil
   - Handle: settlement, pending, expire, cancel, deny
   - Simpan detail metode bayar (transfer, e-wallet, QRIS, dll)

3. **Frontend — Halaman Pembayaran**
   - Embed Midtrans Snap popup di halaman checkout
   - Tampil pilihan metode pembayaran (QRIS, GoPay, OVO, Transfer)
   - Halaman sukses & gagal bayar

4. **Frontend — Riwayat Pembayaran**
   - Di profil pelanggan: riwayat order + status pembayaran
   - Di dashboard admin: laporan transaksi harian

5. **Testing Pembayaran**
   - Test dengan Midtrans sandbox
   - Simulasi berbagai skenario: sukses, gagal, expire

### Output fase ini:
- Pembayaran online berfungsi via Midtrans
- Order otomatis confirmed setelah bayar
- Riwayat transaksi tersimpan

---

## Fase 15 — Rekomendasi Menu Personal

**Prioritas:** Medium  
**Durasi estimasi:** 4–5 hari  
**Tujuan:** Sistem rekomendasi menu berdasarkan preferensi dan riwayat pelanggan.

### Task yang dikerjakan:

1. **Backend — Logika Rekomendasi**
   - Rekomendasi berdasarkan: preferensi diet, alergen personal, riwayat scan/order, kalori target
   - `GET /api/recommendations` — return daftar menu yang direkomendasikan
   - Algoritma sederhana: filter alergen → skor berdasarkan kecocokan diet → boost menu sering di-scan
   - Tabel `customer_preferences`: kalori_target, tujuan (diet/maintenance/bulking), alergen

2. **Backend — Target Nutrisi Harian**
   - Perhitungan kebutuhan kalori (BMR + TDEE) berdasarkan data pelanggan
   - `POST /api/customer/nutrition-target` — set target nutrisi
   - `GET /api/customer/nutrition-summary` — ringkasan nutrisi hari ini dari scan/order

3. **Frontend — Halaman Rekomendasi**
   - Section "Untuk Kamu" di halaman home (saat login)
   - Card menu dengan badge kecocokan diet
   - Penjelasan mengapa menu ini direkomendasikan

4. **Frontend — Pengaturan Preferensi Diet**
   - Form isi data: berat badan, tinggi, usia, aktivitas, tujuan
   - Pilih preferensi diet & daftar alergen
   - Tampil kalori target harian

5. **Frontend — Tracker Nutrisi Harian**
   - Progress bar kalori harian
   - Ringkasan makronutrisi dari scan/order hari ini

### Output fase ini:
- Rekomendasi menu personal berdasarkan profil
- Tracker nutrisi harian tersedia
- Pengalaman lebih personal untuk pelanggan login

---

## Fase 16 — Integrasi WhatsApp Notifikasi

**Prioritas:** Medium  
**Durasi estimasi:** 3–4 hari  
**Tujuan:** Notifikasi otomatis via WhatsApp untuk update order dan promosi.

### Task yang dikerjakan:

1. **Backend — Integrasi WhatsApp API**
   - Gunakan **Fonnte** atau **WA.ME API** (lebih terjangkau untuk UMKM)
   - Alternatif: **Twilio WhatsApp API** (lebih stabil)
   - Install library yang sesuai provider
   - Konfigurasi API key di `.env`

2. **Backend — Template Notifikasi**
   - Order confirmed: "Pesanan #XXXX dikonfirmasi, siap jam HH:MM"
   - Order ready: "Pesanan kamu sudah siap diambil di [lokasi]!"
   - Reminder pickup: "Jangan lupa ambil pesananmu sebelum tutup ya!"
   - Promosi (broadcast): menu baru, promo harian (opsional)

3. **Backend — Trigger Notifikasi**
   - Notif otomatis saat status order berubah
   - Queue system menggunakan `bull` (npm) untuk handle antrian pesan
   - Retry mechanism jika pengiriman gagal

4. **Frontend — Pengaturan Notifikasi (Profil Pelanggan)**
   - Input nomor WhatsApp (dengan verifikasi OTP opsional)
   - Toggle: notifikasi order, notifikasi promosi

5. **Frontend — Manajemen Notifikasi (Admin)**
   - Kirim broadcast manual ke semua pelanggan
   - Lihat log pengiriman notifikasi

### Output fase ini:
- Notifikasi WhatsApp otomatis saat status order berubah
- Pelanggan bisa set preferensi notifikasi

---

## Fase 17 — Integrasi Google Maps Interaktif

**Prioritas:** Low  
**Durasi estimasi:** 3–4 hari  
**Tujuan:** Peta interaktif untuk menampilkan lokasi food truck secara real-time.

### Task yang dikerjakan:

1. **Backend — API Lokasi Real-Time**
   - Update tabel `lokasi_food_truck`: tambah kolom `last_updated`, `is_live`
   - `PUT /api/lokasi/:id/live` — toggle status live food truck
   - `GET /api/lokasi/live` — lokasi food truck yang sedang aktif

2. **Frontend — Peta Google Maps**
   - Gunakan `@react-google-maps/api` (npm)
   - Tampilkan semua lokasi food truck di peta
   - Custom marker dengan icon Salad Kita
   - Info window: nama lokasi, jam buka, status, link "Petunjuk Arah"

3. **Frontend — Fitur Peta Tambahan**
   - "Temukan Lokasi Terdekat" — deteksi GPS pelanggan
   - Filter: hari ini saja / semua lokasi
   - Estimasi jarak dari posisi pelanggan

4. **Frontend — Update Lokasi (Admin/Staff)**
   - Tombol "Kami Sedang di Sini" — staff bisa update lokasi aktif dari HP
   - Ambil koordinat GPS otomatis dari browser

5. **Optimasi**
   - Lazy load komponen peta
   - Fallback jika GPS tidak diizinkan

### Output fase ini:
- Peta interaktif menampilkan lokasi food truck
- Staff bisa update lokasi aktif langsung dari HP
- Pelanggan bisa dapat petunjuk arah ke food truck

---

## Fase 18 — Halaman Edukasi Nutrisi

**Prioritas:** Low  
**Durasi estimasi:** 3–4 hari  
**Tujuan:** Konten edukasi tentang nutrisi untuk meningkatkan literasi gizi pelanggan.

### Task yang dikerjakan:

1. **Backend — API Konten Edukasi**
   - Tabel `articles`: id, judul, slug, konten (rich text), kategori, thumbnail, penulis, status (draft/published), created_at
   - `GET /api/articles` — daftar artikel (publik)
   - `GET /api/articles/:slug` — detail artikel
   - CRUD artikel (admin/ahli_gizi)

2. **Backend — Konten Statis**
   - Panduan memahami label nutrisi
   - Kalkulator BMI & kebutuhan kalori harian
   - Glossary istilah gizi (kalori, protein, serat, dll)

3. **Frontend — Halaman Edukasi (Publik)**
   - Grid artikel dengan thumbnail dan kategori
   - Halaman detail artikel dengan rich text renderer
   - Kategori: Gizi Dasar, Tips Diet, Fakta Bahan Makanan, Resep Sehat

4. **Frontend — Kalkulator Gizi Interaktif**
   - Input: usia, jenis kelamin, berat, tinggi, level aktivitas
   - Output: BMI, BMR, kebutuhan kalori harian, makronutrisi ideal
   - Desain interaktif dengan animasi hasil

5. **Frontend — CMS Artikel (Admin/Ahli Gizi)**
   - Editor rich text menggunakan `react-quill` atau `tiptap`
   - Upload thumbnail, set kategori, publish/draft

### Output fase ini:
- Halaman edukasi nutrisi live dengan artikel
- Kalkulator gizi interaktif tersedia
- Ahli gizi bisa publish konten sendiri

---

## Fase 19 — Export Laporan Operasional

**Prioritas:** Medium  
**Durasi estimasi:** 3–4 hari  
**Tujuan:** Admin/owner bisa export laporan operasional dalam format yang siap pakai.

### Task yang dikerjakan:

1. **Backend — Generate Laporan**
   - Install: `exceljs` (npm) untuk Excel, `pdfkit` (npm) untuk PDF
   - `GET /api/reports/sales` — laporan penjualan (filter: tanggal, lokasi)
   - `GET /api/reports/scan-analytics` — laporan scan QR
   - `GET /api/reports/feedback` — laporan feedback & rating
   - `GET /api/reports/loyalty` — laporan poin loyalitas
   - `GET /api/reports/nutrition` — laporan konsumsi nutrisi pelanggan

2. **Backend — Format Export**
   - **Excel (.xlsx)**: tabel data lengkap, multiple sheet, styling dasar
   - **PDF**: laporan ringkasan dengan header & footer
   - **CSV**: data mentah untuk analisis lanjutan

3. **Frontend — Halaman Export Laporan (Admin/Owner)**
   - Pilih jenis laporan
   - Filter: rentang tanggal, lokasi, kategori
   - Preview ringkasan data sebelum export
   - Tombol download (Excel / PDF / CSV)

4. **Frontend — Scheduled Report (Opsional)**
   - Setting auto-send laporan ke email owner setiap minggu/bulan
   - Gunakan `node-cron` di backend

### Output fase ini:
- Owner bisa export laporan operasional dalam Excel/PDF/CSV
- Data penjualan, scan, feedback, loyalitas tersedia dalam laporan

---

## Fase 20 — Analytics Lanjutan

**Prioritas:** Low  
**Durasi estimasi:** 4–5 hari  
**Tujuan:** Dashboard analytics mendalam dengan insight bisnis yang actionable.

### Task yang dikerjakan:

1. **Backend — API Analytics Lanjutan**
   - Cohort analysis: retensi pelanggan per bulan
   - Analisis menu: menu terpopuler per lokasi, per waktu, konversi scan-to-order
   - Analisis nutrisi: distribusi makronutrisi yang paling banyak dicari
   - Prediksi sederhana: tren scan/order berdasarkan hari & jam (moving average)
   - Segmentasi pelanggan: frequent buyer, one-time, dormant

2. **Backend — Data Pipeline**
   - Aggregasi data harian menggunakan `node-cron`
   - Tabel `analytics_daily_summary` untuk menyimpan data agregat
   - Optimasi query dengan index database yang tepat

3. **Frontend — Dashboard Analytics Lanjutan**
   - Cohort retention heatmap
   - Funnel: scan → lihat detail → feedback → order
   - Peta panas (heatmap) waktu scan per jam & hari
   - Bubble chart: popularitas menu vs rating vs kalori
   - Segment pelanggan dengan breakdown

4. **Frontend — Insight Cards**
   - Rekomendasi otomatis: "Menu X paling laris Sabtu siang, pertimbangkan stok lebih"
   - Alert: "Rating menu Y turun 3 hari berturut-turut"
   - Highlight: "Pelanggan baru meningkat 20% minggu ini"

5. **Library Tambahan**
   - `d3.js` untuk visualisasi custom (heatmap, bubble chart)
   - Atau tetap gunakan `recharts` dengan custom chart

### Output fase ini:
- Dashboard analytics mendalam dengan visualisasi lengkap
- Insight bisnis actionable tersedia untuk owner
- Data segmentasi pelanggan tersedia



## Tech Stack

| Kategori | Teknologi |
|----------|-----------|
| Frontend | React + Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| State | React Context / Zustand |
| Chart | Recharts / Chart.js |
| QR Scanner | html5-qrcode |
| QR Generator | qrcode (npm) |
| Backend | Node.js + Express |
| ORM | Prisma |
| Auth | JWT + bcrypt |
| Database | SQLite |
| Storage | Local Storage (Multer) |
| Deploy FE | Vercel |
| Deploy BE | Railway / Render |
| PWA | Vite PWA Plugin |
