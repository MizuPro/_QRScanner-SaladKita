# Planning Implementasi Website QR Code Scanner Salad Kita

> Dokumen ini memecah seluruh konsep website menjadi fase-fase kecil yang dapat dikerjakan secara bertahap.
> **Tujuan:** Tugas Akhir Matkul Entrepreneurship — fokus pada implementasi UI sesuai gambar desain.

---

## Struktur Project (Monorepo)

```
_QRScanner-SaladKita/               ← Root repository
│
├── frontend/                        ← Aplikasi React + Vite
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/              ← Button, Input, Modal, Card, dll
│   │   │   ├── layout/              ← Sidebar, Header, Footer, Navbar
│   │   │   └── features/            ← QRScanner, NutritionCard, dll
│   │   ├── hooks/
│   │   ├── layouts/                 ← AdminLayout, PublicLayout
│   │   ├── pages/
│   │   │   ├── admin/               ← Halaman dashboard admin
│   │   │   └── public/              ← Halaman publik
│   │   ├── services/                ← Fungsi pemanggilan API (axios)
│   │   ├── store/
│   │   └── utils/
│   └── package.json
│
├── backend/                         ← API Server Node.js + Express
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   └── package.json
│
├── gambar-ui/                       ← Referensi desain UI
├── planning-implementasi.md
└── README.md
```

**Port yang digunakan:**
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3000`

---

## Ringkasan Halaman UI (dari gambar-ui)

> Seluruh halaman berikut **harus diimplementasi** sesuai desain di folder `gambar-ui/`.

| Halaman | File Referensi | Status |
|---------|----------------|--------|
| Beranda / Landing Page | Desktop (5), Mobile (1) | Perlu diselesaikan |
| Scan QR Nutrisi | Desktop (2), Mobile (2) | Sudah ada (perlu polish) |
| Detail Nutrisi (hasil scan) | Desktop (3), Mobile (4) | Sudah ada (perlu polish) |
| Buat Bowl (Custom Bowl) | Desktop (4), Mobile (3) | Belum ada |
| Loyalty & Riwayat Aktivitas | Desktop (1), Mobile (5) | Belum ada |

---

## ✅ Fase 1 — Setup Project & Fondasi (SELESAI)

- Inisialisasi React + Vite (frontend)
- Setup Node.js + Express (backend)
- Konfigurasi Tailwind CSS, React Router
- Setup struktur folder lengkap
- Konfigurasi environment variables

---

## ✅ Fase 2 — Skema Database & Migrasi (SELESAI)

Tabel yang sudah dibuat:
- `users` — admin & staff
- `menu` — daftar menu
- `bahan` — bahan baku dengan data nutrisi
- `komposisi_menu` — relasi menu ↔ bahan
- `batch_produksi` — batch produksi
- `qr_codes` — QR yang digenerate
- `feedback` — feedback pelanggan
- `scan_logs` — log scan QR

---

## ✅ Fase 3 — Autentikasi & Dashboard Admin (SELESAI)

- Login / logout admin (JWT)
- Middleware auth & role
- Layout dashboard admin (sidebar, header)
- Protected route

---

## ✅ Fase 4 — CRUD Menu & Bahan Baku (SELESAI)

- API & UI: CRUD menu + komposisi bahan
- Kalkulasi otomatis total nutrisi
- API & UI: CRUD bahan baku
- Upload foto produk (multer)

---

## ✅ Fase 5 — Batch Produksi & Generator QR Code (SELESAI)

- API & UI: CRUD batch produksi
- Generate QR Code (library `qrcode`)
- Preview & download QR (PNG/SVG)
- Manajemen status QR

---

## ✅ Fase 6 — Halaman Publik: Scan QR & Detail Produk (SELESAI)

- API: `GET /api/scan/:kode_qr` — validasi QR + catat scan log
- UI: Halaman Scan QR (kamera via `html5-qrcode` + input manual)
- UI: Halaman Detail Nutrisi (makronutrisi, bahan, alergen)
- Landing page awal

---

## ✅ Fase 7 — Feedback & Lokasi Food Truck (SELESAI)

- API: CRUD feedback pelanggan
- API: CRUD lokasi food truck
- UI: Form feedback (rating bintang + komentar)
- UI: Halaman lokasi food truck (publik)
- UI: Manajemen feedback & lokasi (admin)

---

## 🔵 Fase 8 — Penyempurnaan UI Beranda & Navigasi Publik

**Durasi estimasi:** 2–3 hari
**Tujuan:** Menyempurnakan halaman Beranda dan navigasi publik agar 100% sesuai dengan `Desktop (5)` dan `Mobile (1)`.

### Task yang dikerjakan:

1. **Navbar Publik**
   - Logo + navigasi: Beranda, Menu, Scan QR, Edukasi, Loyalty, Tentang
   - Tombol "Masuk / Daftar" di kanan
   - Ikon keranjang dengan badge jumlah
   - Responsive: hamburger menu di mobile, bottom nav bar di mobile

2. **Hero Section**
   - Headline: *"Makan Sehat, Cek Nutrisi Seketika"*
   - Sub-teks & CTA: tombol "Scan QR Sekarang" + "Lihat Menu"
   - Foto produk (bowl salad + food truck + kartu QR)
   - Badge fitur: Bahan Segar, Nutrisi Transparan, Ramah Lingkungan

3. **Section Fitur Unggulan** (4 card horizontal)
   - Transparansi Nutrisi
   - Personalisasi Bowl
   - Program Loyalitas Wadah
   - Food Truck & Delivery

4. **Section Cara Kerjanya** (3 langkah)
   - Step 1: Scan QR Code
   - Step 2: Lihat Informasi Nutrisi
   - Step 3: Makan dengan Tenang

5. **Section Menu Favorit**
   - Grid 4 card menu (foto, nama, kalori, badge, harga, tombol +)
   - Link "Lihat Semua Menu →"
   - Data dari API `/api/menu` (ambil 4 menu aktif)

6. **Footer**
   - Logo + tagline
   - Kolom navigasi: Menu, Scan QR, Edukasi, Loyalty, Tentang, Karir
   - Kolom kontak: email, IG, WhatsApp
   - Kolom lokasi food truck + link "Lihat Lokasi"
   - Form newsletter email
   - Copyright

### Output fase ini:
- Beranda tampil persis seperti `Desktop (5)` dan `Mobile (1)`
- Navigasi publik berfungsi di semua halaman
- Responsive mobile & desktop

---

## 🔵 Fase 9 — Halaman Buat Bowl (Custom Bowl Builder)

**Durasi estimasi:** 3–4 hari
**Tujuan:** Implementasi halaman Buat Bowl sesuai `Desktop (4)` dan `Mobile (3)`.

### Deskripsi halaman:
Pelanggan bisa memilih bahan secara mandiri step-by-step, dengan preview nutrisi real-time di sidebar.

### Task yang dikerjakan:

1. **Backend — API Buat Bowl**
   - `GET /api/bahan?kategori=base` — ambil bahan per kategori (base, protein, sayuran, topping, dressing)
   - `POST /api/bowl/preview` — hitung estimasi nutrisi dari kombinasi bahan yang dipilih
   - Respon: kalori total, protein, lemak, karbohidrat, serat, natrium

2. **Frontend — Halaman Buat Bowl (`/menu/buat-bowl`)**
   - **Preset Populer** — 3 tombol preset: High Protein, Low Calorie, Balanced + "Mulai dari Nol"
   - **Step 1: Pilih Base** — grid pilihan (Mixed Greens, Romaine, Spinach, Kale, Brown Rice, Quinoa)
   - **Step 2: Pilih Protein** — grid pilihan (Grilled Chicken, Tuna, Boiled Egg, Tofu, Salmon, Tempe)
   - **Step 3: Pilih Sayuran** — grid multi-pilih minimal 3 jenis
   - **Step 4: Pilih Topping** — grid multi-pilih maksimal 4 jenis
   - **Step 5: Pilih Dressing** — grid pilihan 1 jenis
   - **Step 6: Pilih Porsi** — Reguler (±420 ml) atau Large (±600 ml, +Rp 8.000)
   - Setiap pilihan menampilkan harga tambahan jika ada (+Rp X.XXX)
   - Tanda centang hijau saat item dipilih

3. **Sidebar Ringkasan Bowl (kanan)**
   - Preview foto bowl (generate dari kombinasi)
   - Nama bowl dinamis (contoh: "Balanced Bowl")
   - Daftar bahan terpilih
   - Kalori, Protein, Serat real-time
   - Tabel estimasi nutrisi: Kalori, Protein, Lemak, Karbohidrat, Serat, Natrium
   - Total harga (merah/orange)
   - Tombol "Tambah ke Keranjang" (hijau, full width)
   - Tombol "Lihat Nutrisi Lengkap"

4. **Banner bawah**
   - Informasi QR Label Nutrisi otomatis untuk custom bowl
   - Badge: Transparan, Terpercaya, Mudah Diakses

5. **Mobile Layout**
   - Step-by-step accordion (collapsible per kategori)
   - Summary panel fixed di bottom
   - Scroll horizontal untuk pilihan bahan

### Output fase ini:
- Halaman Buat Bowl tampil sesuai `Desktop (4)` dan `Mobile (3)`
- Estimasi nutrisi update otomatis saat pilihan berubah
- Bahan diambil dari database (data nyata)

---

## 🔵 Fase 10 — Halaman Loyalty & Riwayat Aktivitas

**Durasi estimasi:** 2–3 hari
**Tujuan:** Implementasi halaman Loyalty sesuai `Desktop (1)` dan `Mobile (5)`.

### Catatan:
Sistem poin loyalty cukup **ditampilkan sebagai UI** dengan data dummy/statis untuk keperluan tugas akhir. Backend sederhana untuk membaca data sudah cukup (tidak perlu sistem redeem/earn yang kompleks).

### Task yang dikerjakan:

1. **Backend — Data Loyalty (Sederhana)**
   - Tabel `loyalty_points`: id, nama_pelanggan, poin, level, wadah_dikembalikan
   - `GET /api/loyalty/summary` — data ringkasan (poin, level, wadah, progress reward)
   - `GET /api/loyalty/rewards` — daftar reward yang tersedia
   - Seed data dummy: 1 pelanggan contoh (Ani Sehat, 1250 poin, Level Hijau Sehat)

2. **Frontend — Layout Halaman Loyalty (`/loyalty`)**
   - **Sidebar kiri** (profil pelanggan):
     - Avatar, nama, badge "Member Aktif"
     - Tanggal bergabung
     - Menu Akun: Ringkasan Loyalty, Riwayat Scan & Pesanan, Pengembalian Wadah, Voucher Saya, Profil Saya, Pengaturan Notifikasi, Bantuan & FAQ
     - Tombol "Keluar"

3. **Section Utama — Ringkasan Loyalty**
   - 4 card statistik:
     - **Poin Saya** — angka besar (1.250 poin), setara Rp, berlaku hingga
     - **Level** — nama level (Hijau Sehat), progress bar ke level berikutnya
     - **Wadah Dikembalikan** — jumlah buah, pesan terima kasih
     - **Progress Reward** — persentase (60%), keterangan poin yang dibutuhkan

4. **Section Reward yang Tersedia**
   - 5 card reward horizontal (scroll):
     - Nama reward, deskripsi singkat, ikon, harga poin
     - Tombol "Tukar" (hijau) atau "Detail" (outline)
   - Link "Lihat Semua Reward →"

5. **Section Riwayat Scan & Pesanan**
   - Tabel: Menu, Tanggal, Kalori, Status, Aksi
   - Status badge: Selesai (hijau), Dibatalkan (abu)
   - Tombol "Lihat Nutrisi" per baris
   - Link "Lihat Semua"

6. **Section Pengembalian Wadah (kanan)**
   - Statistik: Total Dikembalikan, Poin Didapat, Menunggu Verifikasi
   - Tombol "Kembalikan Wadah" (hijau)
   - **Dampak Positif Anda**: plastik dihemat (kg), emisi karbon berkurang (CO₂e), hari bumi lebih sehat
   - Link "Lihat Semua"

7. **Mobile Layout**
   - Menu akun berupa accordion/drawer
   - Card statistik 2x2 grid
   - Reward horizontal scroll
   - Tabel riwayat disederhanakan

### Output fase ini:
- Halaman Loyalty tampil sesuai `Desktop (1)` dan `Mobile (5)`
- Data dummy terseed untuk demo
- Tampilan mobile-friendly

---

## 🔵 Fase 11 — Polish UI & Responsive Finishing

**Durasi estimasi:** 1–2 hari
**Tujuan:** Memastikan semua halaman publik tampil konsisten, responsive, dan sesuai desain.

### Task yang dikerjakan:

1. **Penyempurnaan Scan QR** (sesuai `Desktop (2)`, `Mobile (2)`)
   - Tampilan kamera scanner dengan overlay frame hijau
   - Status indicator "Siap memindai" (hijau)
   - Tombol flash/torch di pojok
   - 3 tombol aksi: "Aktifkan Kamera", "Upload QR", "Coba Demo"
   - Section Cara Scan (3 langkah numbered)
   - Section Tips Pencahayaan
   - Section "Kenapa Scan QR Nutrisi?" (5 alasan)
   - Section Riwayat Scan Terbaru (card horizontal)

2. **Penyempurnaan Detail Nutrisi** (sesuai `Desktop (3)`, `Mobile (4)`)
   - Breadcrumb navigasi
   - Card header: foto, nama, deskripsi, badge "Scan Berhasil", kalori, porsi, label (High Fiber dll)
   - Thumbnail QR Code + waktu scan
   - 5 card makronutrisi: Kalori, Protein, Karbohidrat, Lemak, Serat (dengan % AKG)
   - Tabel "Rincian Bahan & Kontribusi Nutrisi" (per bahan: porsi, kalori, protein, karbo, lemak, serat)
   - Sidebar: Donut chart Ringkasan Makro
   - Section Vitamin & Mineral Unggulan
   - Section Informasi Alergen (badge per alergen)
   - Section Informasi Tambahan: dibuat pada, sebaiknya dikonsumsi sebelum, kemasan, poin didapat
   - 2 CTA button bawah: "Simpan ke Riwayat" + "Pesan Lagi"

3. **Halaman Edukasi (Sederhana)**
   - Tampil di navbar → halaman placeholder dengan artikel-artikel nutrisi statis
   - Tidak perlu CMS/backend — cukup konten statis hardcode

4. **Halaman Tentang**
   - Informasi singkat tentang Salad Kita, misi, tim
   - Konten statis

5. **Responsive check semua halaman publik**
   - Test layout mobile (375px) dan desktop (1280px+)
   - Bottom navigation bar di mobile (Beranda, Menu, Scan QR, Loyalty, Akun)
   - Smooth transitions & loading skeleton

### Output fase ini:
- Semua 5 halaman utama tampil pixel-perfect sesuai gambar UI
- Navigasi konsisten di semua halaman
- Responsive mobile & desktop

---

## Ringkasan Fase

| Fase | Fokus | Status |
|------|-------|--------|
| 1 | Setup Project & Fondasi | ✅ Selesai |
| 2 | Skema Database & Migrasi | ✅ Selesai |
| 3 | Autentikasi & Dashboard Admin | ✅ Selesai |
| 4 | CRUD Menu & Bahan Baku | ✅ Selesai |
| 5 | Batch Produksi & QR Code Generator | ✅ Selesai |
| 6 | Halaman Publik: Scan & Detail Produk | ✅ Selesai |
| 7 | Feedback & Lokasi Food Truck | ✅ Selesai |
| 8 | Penyempurnaan UI Beranda & Navigasi | 🔵 Todo |
| 9 | Halaman Buat Bowl (Custom Bowl Builder) | 🔵 Todo |
| 10 | Halaman Loyalty & Riwayat Aktivitas | 🔵 Todo |
| 11 | Polish UI & Responsive Finishing | 🔵 Todo |

---

## Tech Stack

| Kategori | Teknologi |
|----------|-----------|
| Frontend | React + Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| State | React Context / Zustand |
| Chart | Recharts |
| QR Scanner | html5-qrcode |
| QR Generator | qrcode (npm) |
| Backend | Node.js + Express |
| ORM | Prisma |
| Auth | JWT + bcrypt |
| Database | SQLite |
| Storage | Local Storage (Multer) |
