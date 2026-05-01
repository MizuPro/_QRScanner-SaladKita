# Plan Perbaikan Placeholder Website Salad Kita

Dokumen ini adalah rencana kerja untuk mengganti semua bagian website yang masih berupa placeholder, dummy data, konten statis sementara, atau sisa template menjadi fitur/konten yang benar-benar siap dipakai.

## Ringkasan Target

Target akhir perbaikan:

- Semua route publik dan admin punya halaman nyata.
- Data yang seharusnya dinamis diambil dari database/API.
- Gambar produk/bahan tidak lagi bergantung pada placeholder generik.
- Dashboard admin menampilkan ringkasan operasional asli.
- Fitur loyalty, QR admin, edukasi, tentang, akun, lokasi, dan custom bowl punya isi yang konsisten dengan konsep Salad Kita.
- README frontend tidak lagi berisi template bawaan React + Vite.

## Prioritas Pengerjaan

| Prioritas | Area | Alasan |
| --- | --- | --- |
| P0 | Route kosong/placeholder di `App.jsx` | Terlihat langsung oleh user saat navigasi dibuka |
| P0 | Dashboard admin masih angka `0` | Area admin utama harus mencerminkan data sistem |
| P1 | Custom Bowl masih dummy sebagian | Fitur publik penting dan sudah punya UI cukup lengkap |
| P1 | Loyalty masih hardcoded | Sudah ada model database terkait pelanggan, poin, reward, dan order |
| P1 | Landing page menu favorit masih statis | Beranda harus menampilkan data menu aktual |
| P2 | Peta lokasi masih placeholder | Bisa ditingkatkan tanpa mengubah data utama |
| P2 | Gambar fallback/Unsplash/ui-avatar | Perlu dibuat konsisten sebagai asset brand |
| P3 | README frontend dan CSS template tidak terpakai | Tidak berdampak langsung ke fitur, tapi perlu dirapikan |

## 1. Route Placeholder di `frontend/src/App.jsx`

### 1.1 Halaman Edukasi (`/edukasi`)

Masalah:

- Saat ini hanya menampilkan teks `Halaman Edukasi (Fase 11)`.

Target:

- Membuat halaman edukasi nutrisi sederhana, statis, tetapi lengkap.

Rencana implementasi:

1. Buat file `frontend/src/pages/public/Edukasi.jsx`.
2. Isi dengan:
   - Header halaman: `Edukasi Nutrisi`.
   - Artikel ringkas tentang kalori, protein, karbohidrat, lemak sehat, serat, natrium, dan porsi seimbang.
   - Card tips memilih bowl sesuai tujuan: `Rendah Kalori`, `Tinggi Protein`, `Seimbang`, `Tinggi Serat`.
   - Section CTA ke `/menu/buat-bowl` dan `/scan`.
3. Update route `/edukasi` di `App.jsx` agar memakai komponen baru.
4. Pastikan tampil rapi di mobile dan desktop.

Output:

- User melihat halaman edukasi yang informatif, bukan teks sementara.

### 1.2 Halaman Tentang (`/tentang`)

Masalah:

- Saat ini hanya menampilkan teks `Halaman Tentang Kami`.

Target:

- Membuat halaman profil brand Salad Kita.

Rencana implementasi:

1. Buat file `frontend/src/pages/public/Tentang.jsx`.
2. Isi dengan:
   - Cerita singkat Salad Kita.
   - Misi: transparansi nutrisi, bahan segar, dan kemasan berkelanjutan.
   - Nilai brand: sehat, jujur, praktis, lokal.
   - Alur operasional: pilih bahan, produksi batch, tempel QR, pelanggan scan.
   - Section kontak singkat dan link lokasi food truck.
3. Update route `/tentang` di `App.jsx`.

Output:

- Halaman tentang brand siap ditampilkan untuk pelanggan.

### 1.3 Halaman Akun (`/akun`)

Masalah:

- Saat ini hanya menampilkan teks `Halaman Akun`.

Target:

- Membuat halaman akun pelanggan ringan untuk demo.

Rencana implementasi:

1. Buat file `frontend/src/pages/public/Akun.jsx`.
2. Untuk MVP, tampilkan:
   - Card profil pelanggan demo.
   - Ringkasan poin loyalty.
   - Shortcut ke `/loyalty`, riwayat scan, voucher, dan pengembalian wadah.
   - Tombol masuk/daftar nonaktif atau diarahkan ke fase login pelanggan.
3. Jika backend auth pelanggan belum dipakai, gunakan API loyalty summary sebagai data demo.
4. Update route `/akun` di `App.jsx`.

Output:

- Navigasi `Akun` tidak kosong dan tetap selaras dengan fitur loyalty.

### 1.4 Admin QR Code (`/admin/qr`)

Masalah:

- Saat ini hanya menampilkan teks `Halaman QR Code (Segera)`.

Target:

- Membuat halaman manajemen QR Code admin.

Rencana implementasi:

1. Buat file `frontend/src/pages/admin/QRCode/QRCodeList.jsx`.
2. Tambahkan API backend bila belum tersedia:
   - `GET /api/qr` untuk daftar semua QR dengan filter status, menu, batch.
   - `GET /api/qr/batch/:id_batch` sudah ada, tetap dipakai untuk detail batch.
   - `PATCH /api/qr/:id/status` sudah ada, dipakai untuk aktivasi/nonaktif.
3. Isi UI admin:
   - Tabel kode QR, menu, batch, status, tanggal generate.
   - Filter status: `DRAFT`, `AKTIF`, `EXPIRED`, `NONAKTIF`.
   - Tombol download QR.
   - Tombol preview halaman scan.
   - Action ubah status.
4. Update route `/admin/qr` di `App.jsx`.

Output:

- Admin bisa melihat dan mengelola QR Code dari satu halaman khusus.

## 2. Dashboard Admin Masih Data Kosong

File terkait:

- `frontend/src/pages/admin/Dashboard.jsx`

Masalah:

- Stat cards masih hardcoded `0`.
- Komentar menyebut `Placeholder untuk stat cards nanti`.

Target:

- Dashboard menampilkan ringkasan data nyata dari database.

Rencana backend:

1. Buat controller baru, misalnya `backend/src/controllers/dashboardController.js`.
2. Buat route `backend/src/routes/dashboardRoutes.js`.
3. Endpoint:
   - `GET /api/dashboard/summary`
4. Data yang dikembalikan:
   - Total menu aktif.
   - Total bahan baku.
   - Total QR aktif.
   - Total batch hari ini/bulan ini.
   - Total feedback.
   - Rata-rata rating feedback.
   - Total scan QR.
   - Lokasi food truck aktif.
5. Pasang route di server utama.

Rencana frontend:

1. Update `Dashboard.jsx` agar fetch `GET /dashboard/summary`.
2. Tambahkan state loading dan error.
3. Ganti angka hardcoded dengan data API.
4. Tambahkan card tambahan bila diperlukan:
   - Batch Produksi.
   - Feedback Masuk.
   - Total Scan.
5. Pastikan jika API gagal, tampilkan pesan error yang jelas.

Output:

- Dashboard admin benar-benar menjadi ringkasan operasional.

## 3. Custom Bowl Masih Mengandung Dummy/Placeholder

File terkait:

- `frontend/src/pages/public/BuatBowl.jsx`
- `backend/src/controllers/bowlController.js`
- `backend/src/controllers/bahanBakuController.js`

### 3.1 Gambar Bahan Masih `ui-avatars.com`

Masalah:

- Fungsi `getBahanImage` memakai avatar berbasis nama bahan karena database belum punya gambar bahan.

Target:

- Bahan punya gambar atau icon konsisten dari sistem.

Opsi implementasi:

1. Opsi cepat:
   - Buat mapping lokal `ingredientImages` berdasarkan nama/kategori bahan.
   - Simpan asset di `frontend/src/assets/ingredients/`.
2. Opsi ideal:
   - Tambah field `foto_bahan` di model `BahanBaku`.
   - Update Prisma migration.
   - Update CRUD bahan baku agar bisa upload foto bahan.
   - Frontend pakai `foto_bahan` dari API.

Rekomendasi:

- Untuk demo cepat, gunakan mapping asset lokal.
- Untuk produk lebih lengkap, lanjutkan dengan field `foto_bahan`.

Output:

- Grid pilihan bahan tidak lagi memakai avatar placeholder.

### 3.2 Harga Tambahan Masih Dummy Berdasarkan Panjang Nama

Masalah:

- Extra price dihitung dari panjang string nama bahan.

Target:

- Harga tambahan berasal dari data bahan.

Rencana implementasi:

1. Tambah field opsional di `BahanBaku`:
   - `harga_tambahan Int @default(0)`
2. Update migration Prisma.
3. Update seed data bahan dengan harga tambahan realistis:
   - Base umum: `0`.
   - Protein premium: `5000` sampai `12000`.
   - Topping premium: `3000` sampai `8000`.
4. Update form admin bahan agar bisa isi harga tambahan.
5. Update `BuatBowl.jsx`:
   - Hilangkan logika panjang nama.
   - Pakai `bahan.harga_tambahan || 0`.
6. Update perhitungan total harga:
   - `basePrice + sizePrice + sum(harga_tambahan bahan terpilih)`.

Output:

- Harga custom bowl masuk akal dan bisa dikontrol dari admin/database.

### 3.3 Preset Belum Mengisi Bahan

Masalah:

- Tombol `High Protein`, `Low Calorie`, dan `Balanced` hanya mengubah state aktif.

Target:

- Preset otomatis memilih bahan yang sesuai.

Rencana implementasi:

1. Definisikan konfigurasi preset:
   - `High Protein`: protein tinggi + base hijau + topping rendah gula.
   - `Low Calorie`: base sayuran + dressing ringan + topping minimal.
   - `Balanced`: base, protein, sayuran, topping, dressing seimbang.
2. Buat helper `applyPreset(presetId)`.
3. Preset memilih bahan berdasarkan:
   - Nama bahan prioritas jika ada.
   - Fallback berdasarkan kategori dan nilai nutrisi.
4. Setelah preset dipilih:
   - Update `selectedBahan`.
   - Update `activePreset`.
   - Trigger preview nutrisi.
5. Tampilkan pesan kecil jika bahan preset tidak lengkap di database.

Output:

- Preset menjadi fitur nyata, bukan sekadar tombol visual.

### 3.4 Preview Bowl Masih Gambar Statis Unsplash

Masalah:

- Sidebar preview selalu menampilkan foto salad dari Unsplash.

Target:

- Preview mencerminkan pilihan user secara lebih relevan.

Rencana implementasi:

1. Opsi cepat:
   - Gunakan gambar lokal berdasarkan preset:
     - `high-protein-bowl.jpg`
     - `low-calorie-bowl.jpg`
     - `balanced-bowl.jpg`
     - `custom-bowl.jpg`
2. Opsi visual lebih baik:
   - Buat komponen `BowlPreview` dengan layer warna/icon bahan terpilih.
   - Base menentukan warna dasar.
   - Protein/topping menambah chip visual kecil di atas bowl.
3. Hapus komentar `Replace with real dynamic image later`.

Output:

- Preview bowl tidak terasa sebagai placeholder.

### 3.5 Icon Porsi Masih Manual Placeholder

Masalah:

- Ukuran porsi memakai bentuk kotak CSS manual dengan komentar `placeholder icon`.

Target:

- Icon porsi menjadi icon konsisten.

Rencana implementasi:

1. Gunakan icon `Package`, `CupSoda`, atau `Bowl` jika tersedia dari `lucide-react`.
2. Jika tidak ada icon yang cocok, buat komponen kecil `PortionIcon` berbasis CSS tanpa komentar placeholder.
3. Samakan visual untuk Reguler dan Large.

Output:

- UI porsi terlihat final.

## 4. Loyalty Masih Hardcoded/Dummy

File terkait:

- `frontend/src/pages/public/Loyalty.jsx`
- `backend/src/controllers/loyaltyController.js`
- `backend/prisma/schema.prisma`

Masalah:

- Frontend `Loyalty.jsx` memakai object hardcoded.
- Backend `loyaltyController.js` juga mengembalikan data hardcoded.
- Padahal schema sudah punya model `Customer`, `LoyaltyPoint`, `WadahReturn`, `Reward`, `Order`, dan `OrderItem`.

Target:

- Halaman loyalty mengambil data dari database/API.

Rencana backend:

1. Update `loyaltyController.getSummary` agar membaca dari database.
2. Untuk MVP tanpa login pelanggan, tentukan customer demo:
   - Dari query `customerId`.
   - Atau fallback ke customer pertama di database.
3. Summary dihitung dari:
   - Total poin = sum `LoyaltyPoint` EARN - REDEEM.
   - Wadah dikembalikan = sum `WadahReturn.jumlah_wadah`.
   - Riwayat pesanan = `Order` + `OrderItem` + `Menu`.
   - Dampak positif = rumus dari jumlah wadah.
4. Update `getRewards` agar membaca tabel `Reward`.
5. Pastikan `backend/prisma/seed.js` mengisi:
   - 1 customer demo.
   - Beberapa loyalty points.
   - Beberapa wadah returns.
   - Beberapa rewards.
   - Beberapa orders/order_items.

Rencana frontend:

1. Update `Loyalty.jsx` untuk fetch:
   - `GET /loyalty/summary`
   - `GET /loyalty/rewards`
2. Tambahkan state loading dan error.
3. Format angka dan tanggal di frontend.
4. Ganti gambar Unsplash riwayat pesanan dengan foto menu dari API jika ada.
5. Jika belum ada data, tampilkan empty state yang sopan.

Output:

- Loyalty tetap bisa demo, tetapi sumber datanya dari database.

## 5. Landing Page Menu Favorit Masih Statis

File terkait:

- `frontend/src/pages/public/LandingPage.jsx`

Masalah:

- `favoriteMenus` masih array statis.
- Gambar masih Unsplash.
- Harga dan kalori tidak mengikuti database.

Target:

- Section `Menu Favorit` menampilkan 4 menu aktif dari API.

Rencana implementasi:

1. Tambahkan `useState` dan `useEffect` di `LandingPage.jsx`.
2. Fetch `GET /menu?status=AKTIF&limit=4`.
3. Mapping data:
   - Nama: `nama_menu`.
   - Harga: `harga`.
   - Kalori: `total_nutrisi.kalori`.
   - Tag: `kategori` atau label dari nutrisi.
   - Image: `foto_produk`.
4. Buat fallback image lokal jika menu belum punya foto.
5. Tombol `Lihat Semua Menu` diarahkan ke `/menu`.
6. Tombol `+` bisa:
   - Untuk MVP: arahkan ke `/menu`.
   - Untuk fase order: masukkan ke cart.

Output:

- Beranda menampilkan menu aktual yang dikelola admin.

## 6. Peta Lokasi Food Truck Masih Placeholder

File terkait:

- `frontend/src/pages/public/LokasiFoodTruck.jsx`

Masalah:

- Card kiri hanya pola dekoratif dan teks `Peta interaktif akan segera hadir`.

Target:

- Area peta punya fungsi nyata.

Opsi implementasi:

1. Opsi cepat tanpa API map:
   - Tampilkan daftar titik lokasi pada mini map sederhana berbasis CSS.
   - Jika lokasi punya latitude/longitude, tampilkan marker relatif.
   - Sediakan tombol `Buka Semua di Google Maps`.
2. Opsi lebih baik:
   - Embed Google Maps search/iframe untuk lokasi aktif pertama.
   - Klik lokasi mengubah map aktif.
3. Opsi ideal:
   - Integrasi Leaflet/OpenStreetMap.
   - Tampilkan semua lokasi aktif sebagai marker.

Rekomendasi:

- Gunakan Leaflet/OpenStreetMap jika ingin peta interaktif tanpa API key.

Rencana implementasi:

1. Pastikan data lokasi punya `latitude` dan `longitude`.
2. Tambahkan dependency map bila memilih Leaflet.
3. Buat komponen `FoodTruckMap`.
4. Jika koordinat belum tersedia, fallback ke Google Maps search berbasis alamat.
5. Hapus teks `akan segera hadir`.

Output:

- Halaman lokasi benar-benar membantu navigasi pelanggan.

## 7. Fallback Gambar Masih Menggunakan Unsplash/Placehold.co/ui-avatar

File terkait utama:

- `LandingPage.jsx`
- `MenuPublic.jsx`
- `ProductDetail.jsx`
- `Scanner.jsx`
- `BuatBowl.jsx`
- `Loyalty.jsx`

Masalah:

- Beberapa gambar memakai Unsplash sebagai konten utama atau fallback.
- `MenuPublic.jsx` memakai `https://placehold.co/400x300?text=No+Image`.
- `ui-avatars.com` dipakai untuk bahan dan avatar.

Target:

- Website punya fallback asset sendiri.

Rencana implementasi:

1. Buat folder:
   - `frontend/src/assets/images/`
   - `frontend/src/assets/ingredients/`
2. Siapkan asset lokal:
   - `default-bowl.jpg`
   - `default-menu.jpg`
   - `food-truck.jpg`
   - `avatar-customer.jpg` atau avatar brand.
   - Beberapa gambar bahan utama.
3. Buat helper:
   - `frontend/src/utils/assets.js`
   - Fungsi `getApiAssetUrl(path)`.
   - Fungsi `getMenuImage(menu)`.
   - Fungsi `getIngredientImage(bahan)`.
4. Replace semua hardcoded Unsplash/Placehold/ui-avatar yang berfungsi sebagai fallback.
5. Unsplash boleh tetap dipakai hanya jika memang dimaksud sebagai contoh konten, tetapi lebih baik diganti dengan asset lokal untuk konsistensi.

Output:

- Tampilan lebih stabil dan tidak tergantung layanan gambar eksternal.

## 8. `MenuPublic.jsx` Perlu Dirapikan dari URL Hardcoded

Masalah:

- Gambar menu memakai `http://localhost:3000${menu.foto_menu}`.
- Field yang dipakai `foto_menu`, sementara schema dan controller memakai `foto_produk`.

Target:

- Path gambar konsisten dengan API config.

Rencana implementasi:

1. Gunakan `import.meta.env.VITE_API_URL.replace('/api', '')` sebagai base backend.
2. Pakai field `menu.foto_produk`.
3. Tambahkan fallback asset lokal.
4. Audit file lain yang memakai `foto_menu` atau URL hardcoded localhost.

Output:

- Gambar menu tampil benar di development maupun production.

## 9. Frontend README Masih Template React + Vite

File terkait:

- `frontend/README.md`

Masalah:

- Masih berisi template bawaan React + Vite.

Target:

- README frontend menjelaskan aplikasi Salad Kita.

Rencana implementasi:

1. Ganti isi README dengan:
   - Nama app: `Salad Kita Frontend`.
   - Stack: React, Vite, Tailwind, React Router, Zustand, Axios.
   - Cara install dan run.
   - Struktur folder singkat.
   - Environment variable `VITE_API_URL`.
   - Daftar route publik dan admin.
2. Samakan dengan README root agar tidak bentrok.

Output:

- Dokumentasi frontend tidak lagi terlihat sebagai proyek template.

## 10. `App.css` Masih Sisa Template dan Tidak Dipakai

File terkait:

- `frontend/src/App.css`

Masalah:

- Berisi CSS template Vite seperti `.hero`, `.vite`, `#next-steps`.
- Tidak terlihat di-import oleh `main.jsx` atau `App.jsx`.

Target:

- Project bersih dari sisa template.

Rencana implementasi:

1. Pastikan tidak ada import `App.css`.
2. Jika benar tidak dipakai, hapus file.
3. Jika ingin tetap ada, kosongkan dan isi komentar singkat bahwa styling utama ada di `index.css` dan Tailwind.

Output:

- Tidak ada file template yang membingungkan.

## 11. Seed Data Harus Mendukung Tampilan Final

Masalah:

- Beberapa fitur bisa terlihat kosong jika seed tidak lengkap.

Target:

- Seed data cukup untuk demo semua halaman.

Rencana implementasi:

1. Update `backend/prisma/seed.js`.
2. Data minimal:
   - 6 sampai 10 bahan per kategori: Base, Protein, Sayuran, Topping, Dressing.
   - Harga tambahan bahan premium.
   - Menu aktif dengan foto produk.
   - 2 batch produksi.
   - Beberapa QR aktif dan draft.
   - 1 customer demo.
   - Loyalty points, wadah returns, rewards, orders.
   - 2 sampai 4 lokasi food truck dengan koordinat.
   - Feedback demo.
3. Pastikan seed bisa dijalankan ulang tanpa duplikasi berlebihan, gunakan `upsert` bila memungkinkan.

Output:

- Semua halaman punya data demo yang cukup saat project dijalankan dari nol.

## 12. Urutan Eksekusi yang Disarankan

### Tahap A: Hilangkan Route Kosong

1. Buat halaman `Edukasi.jsx`.
2. Buat halaman `Tentang.jsx`.
3. Buat halaman `Akun.jsx`.
4. Buat halaman admin `QRCodeList.jsx`.
5. Update routing di `App.jsx`.

Estimasi: 1 sampai 2 hari.

### Tahap B: Dinamisasi Data Utama

1. Buat endpoint dashboard summary.
2. Update `Dashboard.jsx`.
3. Update landing page agar menu favorit dari API.
4. Rapikan URL gambar menu di `MenuPublic.jsx`.

Estimasi: 1 sampai 2 hari.

### Tahap C: Selesaikan Custom Bowl

1. Tambah harga tambahan bahan.
2. Ganti dummy price.
3. Implement preset logic.
4. Ganti gambar bahan dan preview bowl.
5. Rapikan icon porsi.

Estimasi: 2 sampai 4 hari.

### Tahap D: Selesaikan Loyalty

1. Update seed loyalty/customer/reward/order.
2. Update controller loyalty agar database-driven.
3. Update frontend loyalty agar fetch API.
4. Tambah loading, error, dan empty state.

Estimasi: 2 sampai 3 hari.

### Tahap E: Polish dan Dokumentasi

1. Implement peta lokasi.
2. Ganti fallback gambar eksternal.
3. Update `frontend/README.md`.
4. Hapus/rapikan `App.css`.
5. Test build frontend dan jalankan smoke test manual.

Estimasi: 1 sampai 2 hari.

## 13. Checklist Verifikasi

Setelah semua perubahan:

- [ ] `/` menampilkan menu favorit dari API.
- [ ] `/edukasi` bukan placeholder.
- [ ] `/tentang` bukan placeholder.
- [ ] `/akun` bukan placeholder.
- [ ] `/loyalty` mengambil data dari API/database.
- [ ] `/lokasi` punya peta atau navigasi yang nyata.
- [ ] `/menu/buat-bowl` tidak memakai dummy price.
- [ ] Preset custom bowl benar-benar memilih bahan.
- [ ] Gambar bahan tidak lagi `ui-avatars.com`.
- [ ] Preview bowl tidak lagi komentar `Replace with real dynamic image later`.
- [ ] `/admin/dashboard` menampilkan data ringkasan asli.
- [ ] `/admin/qr` punya halaman manajemen QR.
- [ ] Tidak ada teks `Segera`, `Fase`, `Placeholder`, `dummy`, atau `mockup` yang tampil ke user sebagai konten final.
- [ ] `frontend/README.md` sudah sesuai project.
- [ ] `npm run build` frontend berhasil.
- [ ] Backend berjalan dan endpoint baru bisa diakses.

## 14. Catatan Teknis

- Gunakan pola API service yang sudah ada di `frontend/src/services`.
- Hindari hardcoded `localhost` di komponen; ambil dari `VITE_API_URL`.
- Jika menambah field Prisma, jalankan migration dan update seed.
- Untuk fitur demo tanpa login pelanggan, gunakan customer demo dari seed atau query `customerId`.
- Bedakan placeholder form yang normal dengan konten placeholder. Contoh `placeholder="Cari menu..."` pada input tidak perlu dihapus.

