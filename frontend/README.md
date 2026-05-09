# Salad Kita Frontend

Frontend aplikasi web Salad Kita untuk pelanggan dan admin. Aplikasi ini dibangun dengan React + Vite, Tailwind CSS, React Router, Axios, Zustand, dan `html5-qrcode`.

## Fungsi Utama

- Halaman publik: beranda, menu, custom bowl, scan QR, detail produk, feedback, lokasi food truck, edukasi, loyalty, akun, dan tentang.
- Halaman admin: login, dashboard, menu, bahan baku, batch produksi, QR Code, feedback, dan lokasi food truck.
- Integrasi API backend melalui `VITE_API_URL`.
- Scanner QR berbasis kamera browser menggunakan `html5-qrcode`.
- Auth admin memakai token JWT yang disimpan di Zustand.

## Prasyarat

- Node.js 18+
- npm
- Backend Salad Kita berjalan di `http://localhost:3000`

## Environment

Buat atau sesuaikan file `.env` di folder `frontend/`:

```env
VITE_API_URL=http://localhost:3000/api
```

`VITE_API_URL` dipakai oleh service Axios di `src/services/api.js`. Untuk asset upload backend, frontend memakai base URL dari nilai ini dengan menghapus suffix `/api`.

## Menjalankan Aplikasi

Install dependency:

```bash
npm install
```

Jalankan dev server:

```bash
npm run dev
```

Default URL Vite:

```text
http://localhost:5173
```

Build production:

```bash
npm run build
```

Preview hasil build:

```bash
npm run preview
```

Lint:

```bash
npm run lint
```

Catatan: beberapa file lama mungkin masih memiliki warning/error lint global. Untuk perubahan baru, jalankan lint pada file terkait bila ingin verifikasi lebih terarah, misalnya:

```bash
npx eslint src/pages/public/MenuPublic.jsx
```

## Struktur Folder

```text
src/
  components/
    common/       # ProtectedRoute dan komponen umum
    layout/       # Layout admin dan auth
    layouts/      # Layout publik
  pages/
    admin/        # Halaman dashboard admin
    public/       # Halaman pelanggan
  services/       # Axios service per domain API
  store/          # Zustand auth store
  App.jsx         # Routing utama
  main.jsx        # Entry React
```

## Route Publik

| Route | Halaman |
| --- | --- |
| `/` | Landing page |
| `/menu` | Daftar menu aktif dari database |
| `/menu/buat-bowl` | Custom Bowl Builder |
| `/scan` | Scanner QR Code |
| `/product/:kode_qr` | Detail nutrisi hasil scan |
| `/feedback/:kode_qr` | Form feedback pelanggan |
| `/lokasi` | Lokasi food truck |
| `/edukasi` | Edukasi nutrisi |
| `/loyalty` | Loyalty dan riwayat aktivitas |
| `/akun` | Ringkasan akun pelanggan |
| `/tentang` | Tentang Salad Kita |

## Route Admin

Semua route admin dilindungi `ProtectedRoute` dan membutuhkan token login admin.

| Route | Halaman |
| --- | --- |
| `/login` | Login admin |
| `/admin/dashboard` | Ringkasan operasional dari API dashboard |
| `/admin/menu` | CRUD menu |
| `/admin/bahan` | CRUD bahan baku |
| `/admin/batch` | Batch produksi |
| `/admin/qr` | Manajemen QR Code |
| `/admin/feedback` | Monitoring feedback |
| `/admin/lokasi` | Manajemen lokasi food truck |

## Integrasi Data

Frontend mengambil data dari backend melalui service di `src/services/`.

Contoh service penting:

- `api.js`: konfigurasi Axios, auth header, dan handler 401.
- `menuService.js`: daftar menu, detail menu, CRUD menu, komposisi.
- `bahanBakuService.js`: daftar dan CRUD bahan baku.
- `bowlService.js`: preview nutrisi custom bowl.
- `dashboardService.js`: ringkasan dashboard admin.
- `qrService.js`: generate, daftar, dan update status QR Code.
- `lokasiService.js`: lokasi food truck publik/admin.
- `feedbackService.js`: feedback pelanggan/admin.
- `scanService.js`: validasi QR hasil scan.

## Catatan Data

- Menu publik mengambil data aktif dari database lewat endpoint `/api/menu?status=AKTIF`.
- Custom Bowl mengambil bahan dari `/api/bahan` dan preset dari `/api/bowl/presets`.
- Metadata builder seperti kategori, porsi default, harga tambahan, label visual, dan warna visual berasal dari tabel `bahan_baku`.
- QR admin mengambil data dari endpoint `/api/qr`.

