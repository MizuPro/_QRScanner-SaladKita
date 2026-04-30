# QR Scanner Salad Kita

<p align="left">
  Monorepo aplikasi web <b>QR Scanner Salad Kita</b> untuk pengalaman pelanggan dan operasional admin dalam satu platform.
</p>

<p align="left">
  <img src="https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB?logo=react&logoColor=white" alt="Frontend React Vite" />
  <img src="https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?logo=node.js&logoColor=white" alt="Backend Node Express" />
  <img src="https://img.shields.io/badge/ORM-Prisma-2D3748?logo=prisma&logoColor=white" alt="Prisma ORM" />
  <img src="https://img.shields.io/badge/State-Zustand-000000" alt="Zustand State" />
  <img src="https://img.shields.io/badge/Style-Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

## Ringkasan

Project ini terdiri dari:
- `frontend/`: aplikasi React untuk public pages (menu, scan, loyalty, feedback, lokasi) dan admin dashboard.
- `backend/`: API server Express + Prisma untuk autentikasi, manajemen menu/bahan, batch QR, feedback, loyalty, dan lokasi.

## Preview UI

> Screenshot real dari folder `gambar-ui/`.

| Desktop | Mobile |
|---|---|
| <img src="./gambar-ui/Desktop%20(1).png" alt="Desktop Preview 1" width="100%" /> | <img src="./gambar-ui/Mobile%20(1).png" alt="Mobile Preview 1" width="100%" /> |
| <img src="./gambar-ui/Desktop%20(3).png" alt="Desktop Preview 2" width="100%" /> | <img src="./gambar-ui/Mobile%20(3).png" alt="Mobile Preview 2" width="100%" /> |

## Arsitektur Singkat

```mermaid
flowchart LR
  U[User/Public] --> F[Frontend React + Vite]
  A[Admin] --> F
  F -->|REST API| B[Backend Express]
  B --> P[(Prisma ORM)]
  P --> D[(Database)]
  B --> S[/uploads static/]
```

## Fitur Utama

- Public experience: landing page, menu, scan QR, detail produk, loyalty, feedback, lokasi food truck.
- Admin panel: login, dashboard, CRUD menu & bahan baku, batch management, feedback monitoring, lokasi management.
- Backend hardening: `helmet`, `cors`, `morgan`, dan `express-rate-limit`.

## Struktur Repository

```text
.
├─ frontend/        # React + Vite app
├─ backend/         # Express API + Prisma
├─ gambar-ui/       # Screenshot UI project
├─ konsep-website.md
├─ planning-implementasi.md
└─ run.bat
```

## Quick Start

### 1) Prasyarat

- Node.js 18+ (disarankan versi LTS terbaru)
- npm

### 2) Jalankan Backend

```bash
cd backend
npm install
npm run dev
```

Default server: `http://localhost:3000`

Health check:
```bash
GET /api/health
```

### 3) Jalankan Frontend

```bash
cd frontend
npm install
npm run dev
```

Default app: `http://localhost:5173`

## Environment Variables (Minimum)

Backend membutuhkan minimal variabel berikut:

```env
DATABASE_URL=...
JWT_SECRET=...
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

> Simpan di `backend/.env`.

## Tech Stack

**Frontend**
- React 19
- Vite
- Tailwind CSS
- React Router
- Zustand
- Axios
- html5-qrcode

**Backend**
- Node.js + Express
- Prisma ORM
- PostgreSQL/SQLite (sesuai `DATABASE_URL`)
- JWT Auth
- Multer (upload)

## Catatan

- Folder `backend/uploads/` digunakan untuk file statis (misalnya gambar menu).
- Beberapa halaman public/admin masih bertahap dan akan berkembang sesuai `planning-implementasi.md`.
