# Konsep dan Planning Website QR Code Scanner Salad Kita

## 1. Ringkasan Konsep

Website QR Code Scanner Salad Kita adalah sistem web yang digunakan untuk menampilkan informasi nutrisi produk secara cepat, transparan, dan mudah diakses oleh pelanggan. Sistem ini menjadi bagian penting dari nilai utama Salad Kita, yaitu menyediakan makanan sehat berbentuk bowl dengan informasi gizi yang jelas, praktis, dan dapat dipercaya.

Pada konsep bisnis Salad Kita, QR Code digunakan sebagai media akses informasi nutrisi pada setiap produk. Pelanggan cukup memindai QR Code yang tertera pada kemasan bowl, lalu website akan menampilkan detail menu, bahan, kalori, makronutrisi, informasi alergen, rekomendasi konsumsi, serta informasi tambahan yang mendukung keputusan pelanggan dalam memilih makanan sehat.

Website ini tidak hanya berfungsi sebagai halaman scanner untuk pelanggan, tetapi juga sebagai sistem internal bagi tim Salad Kita untuk mengelola database nutrisi, menu, stok bahan, batch produksi, dan pembuatan QR Code untuk setiap produk.

## 2. Tujuan Pembuatan Website

Tujuan utama pembuatan website QR Code Scanner Salad Kita adalah:

1. Memberikan transparansi informasi nutrisi kepada pelanggan.
2. Meningkatkan kepercayaan pelanggan terhadap klaim makanan sehat Salad Kita.
3. Mempermudah pelanggan mengetahui kandungan kalori, protein, karbohidrat, lemak, serat, dan komposisi bahan.
4. Mendukung fitur personalisasi menu sesuai kebutuhan pelanggan.
5. Membantu operasional internal dalam pembuatan dan pengelolaan QR Code produk.
6. Menjadi pembeda utama Salad Kita dibandingkan produk makanan sehat lain yang belum memiliki transparansi nutrisi secara digital.
7. Mendukung promosi, loyalitas pelanggan, dan edukasi gaya hidup sehat.

## 3. Pengguna Sistem

Website ini perlu dirancang untuk beberapa jenis pengguna, yaitu:

### 3.1 Pelanggan

Pelanggan adalah pengguna utama yang akan memindai QR Code pada kemasan bowl. Mereka membutuhkan tampilan yang sederhana, cepat, mobile-friendly, dan mudah dipahami.

Kebutuhan pelanggan:

- Melihat informasi nutrisi dengan cepat.
- Mengetahui bahan yang digunakan.
- Melihat informasi alergen.
- Mengetahui apakah menu sesuai dengan tujuan diet atau kebutuhan pribadi.
- Melihat rekomendasi menu lain.
- Memberikan rating atau feedback.
- Mengakses informasi lokasi food truck dan promo.

### 3.2 Tim Operasional

Tim operasional menggunakan sistem untuk memastikan setiap produk yang dijual memiliki QR Code yang sesuai dengan menu dan batch produksi.

Kebutuhan tim operasional:

- Membuat QR Code untuk menu atau batch tertentu.
- Mengecek data produk sebelum dicetak.
- Memastikan QR Code aktif dan dapat dipindai.
- Menghubungkan QR Code dengan menu yang benar.
- Melihat riwayat batch produksi.

### 3.3 Admin atau Manajer IT dan Sistem Data

Admin bertanggung jawab mengelola data menu, bahan baku, nilai nutrisi, dan validasi informasi yang akan ditampilkan kepada pelanggan.

Kebutuhan admin:

- Login ke dashboard.
- Mengelola data menu.
- Mengelola data bahan baku.
- Mengelola database nutrisi.
- Membuat dan memperbarui QR Code.
- Melihat analytics scan.
- Mengelola feedback pelanggan.
- Menjaga keamanan dan konsistensi data.

### 3.4 Ahli Gizi atau Nutritionist

Ahli gizi bertugas memastikan data nutrisi yang ditampilkan akurat dan sesuai dengan standar porsi produk.

Kebutuhan ahli gizi:

- Memverifikasi kandungan nutrisi menu.
- Memperbarui data nutrisi bahan.
- Memberikan catatan rekomendasi konsumsi.
- Meninjau perubahan formula menu sebelum dipublikasikan.

## 4. Fitur Utama yang Harus Ada

### 4.1 Fitur Scan QR Code

Fitur ini adalah fitur inti dari website. Pelanggan dapat memindai QR Code melalui kamera perangkat atau membuka URL dari QR Code yang sudah ditempel pada kemasan.

Detail fitur:

- Tombol Scan QR Code.
- Akses kamera dari browser.
- Alternatif input kode manual jika kamera gagal.
- Redirect otomatis ke halaman detail produk.
- Validasi QR Code aktif atau tidak.
- Tampilan error jika QR Code tidak ditemukan, expired, atau salah.

Catatan teknis:

QR Code sebaiknya tidak menyimpan seluruh data nutrisi secara langsung. QR Code cukup menyimpan URL unik, misalnya:

```text
https://saladkita.id/scan/SK-BOWL-2026-0001
```

Dengan cara ini, data nutrisi tetap bisa diperbarui dari server tanpa harus mencetak ulang QR Code jika hanya terjadi pembaruan kecil.

### 4.2 Halaman Detail Nutrisi Produk

Setelah QR Code dipindai, pelanggan diarahkan ke halaman detail produk.

Data yang ditampilkan:

- Nama menu.
- Foto produk.
- Deskripsi singkat menu.
- Total kalori.
- Protein.
- Karbohidrat.
- Lemak.
- Serat.
- Gula.
- Sodium, jika diperlukan.
- Daftar bahan.
- Daftar topping.
- Jenis dressing.
- Informasi alergen.
- Tanggal produksi.
- Estimasi batas konsumsi.
- Status kesegaran produk.
- Label kategori, misalnya high protein, low calorie, vegan friendly, atau balanced meal.

Tampilan halaman harus sederhana dan langsung menonjolkan informasi utama seperti kalori dan makronutrisi.

### 4.3 Fitur Informasi Bahan dan Asal Bahan

Karena Salad Kita mengutamakan bahan segar dan pemasok lokal, website perlu menyediakan informasi bahan secara ringkas.

Detail fitur:

- Daftar bahan utama.
- Sumber bahan, misalnya pasar lokal, petani lokal, atau distributor.
- Status kesegaran bahan.
- Catatan bahan yang berpotensi menyebabkan alergi.
- Informasi bahan yang sedang diganti jika terjadi penyesuaian stok.

Fitur ini membantu memperkuat kepercayaan pelanggan terhadap kualitas produk.

### 4.4 Fitur Personalisasi Menu

Fitur personalisasi dapat digunakan untuk menyesuaikan menu dengan kebutuhan pelanggan. Pada tahap MVP, fitur ini bisa dibuat sederhana terlebih dahulu.

Pilihan personalisasi:

- Tujuan konsumsi: diet, energi harian, tinggi protein, rendah kalori, atau makanan ringan sehat.
- Preferensi bahan: tanpa ayam, tanpa telur, tanpa kacang, tanpa dressing tertentu.
- Preferensi rasa: gurih, segar, pedas ringan, atau dressing Nusantara.
- Mood pelanggan: fokus, santai, produktif, atau self-reward sehat.

Output personalisasi:

- Rekomendasi menu yang cocok.
- Saran topping tambahan.
- Estimasi perubahan kalori jika topping ditambahkan atau dikurangi.

### 4.5 Fitur Pemesanan Menu

Karena konsep business plan menyebutkan aplikasi web juga mendukung proses pemesanan, website QR Code Scanner dapat dihubungkan dengan fitur order.

Detail fitur:

- Lihat daftar menu.
- Pilih menu dan topping.
- Pilih lokasi food truck terdekat.
- Pilih waktu ambil pesanan.
- Estimasi harga.
- Catatan pesanan.
- Status pesanan: dibuat, diproses, siap diambil, selesai.

Untuk MVP, pembayaran bisa dilakukan di tempat terlebih dahulu. Setelah sistem stabil, pembayaran digital dapat ditambahkan.

### 4.6 Fitur Lokasi dan Jadwal Food Truck

Karena Salad Kita menggunakan model food truck keliling, website perlu menampilkan lokasi dan jadwal operasional.

Detail fitur:

- Lokasi food truck hari ini.
- Jadwal shift pagi: 07.00 sampai 10.00 WIB.
- Jadwal shift sore: 15.00 sampai 18.00 WIB.
- Titik operasional kampus atau perkantoran.
- Link buka lokasi di Google Maps.
- Status food truck: buka, istirahat, berpindah lokasi, atau tutup.

Fitur ini penting agar pelanggan tidak hanya mendapatkan informasi nutrisi, tetapi juga tahu di mana produk bisa dibeli.

### 4.7 Fitur Program Loyalitas Pengembalian Wadah

Salad Kita memiliki konsep pengembalian wadah dan loyalitas. Website dapat mendukung program ini agar lebih mudah dicatat.

Detail fitur:

- Pelanggan memasukkan kode transaksi atau scan QR Code wadah.
- Sistem mencatat jumlah pengembalian wadah.
- Pelanggan mendapat poin atau diskon.
- Riwayat poin pelanggan.
- Informasi reward, misalnya diskon pembelian berikutnya.

Untuk tahap awal, sistem loyalitas dapat dibuat tanpa akun penuh. Pelanggan bisa memakai nomor WhatsApp sebagai identitas sederhana.

### 4.8 Fitur Feedback dan Rating

Feedback pelanggan penting untuk evaluasi kualitas produk dan operasional.

Detail fitur:

- Rating rasa.
- Rating kesegaran.
- Rating porsi.
- Rating kejelasan informasi nutrisi.
- Kolom komentar.
- Tombol laporkan masalah, misalnya QR tidak terbaca atau data tidak sesuai.

Data feedback dapat membantu tim mengevaluasi kualitas produk dan meningkatkan layanan.

### 4.9 Dashboard Admin

Dashboard admin digunakan oleh tim internal untuk mengelola seluruh data sistem.

Menu dashboard:

- Login admin.
- Dashboard ringkasan.
- Manajemen menu.
- Manajemen bahan baku.
- Manajemen data nutrisi.
- Manajemen batch produksi.
- Generator QR Code.
- Riwayat QR Code.
- Analytics scan.
- Feedback pelanggan.
- Pengaturan lokasi food truck.
- Pengaturan promo dan loyalitas.

Dashboard harus dibuat sederhana, karena pengguna internal tidak semuanya berlatar belakang teknis.

### 4.10 Fitur Generator QR Code

Fitur ini digunakan untuk membuat QR Code bagi setiap menu atau batch produksi.

Detail fitur:

- Pilih menu.
- Pilih batch produksi.
- Generate kode unik.
- Generate QR Code dalam format PNG atau SVG.
- Download QR Code untuk dicetak.
- Status QR: aktif, nonaktif, expired, atau draft.
- Preview halaman hasil scan sebelum QR dicetak.

Format kode QR bisa menggunakan pola:

```text
SK-[KATEGORI]-[TAHUN]-[NOMOR]
```

Contoh:

```text
SK-BOWL-2026-0001
```

### 4.11 Fitur Batch Produksi

Batch produksi penting karena produk makanan memiliki tanggal produksi dan kualitas yang harus dipantau.

Detail fitur:

- Nomor batch.
- Tanggal produksi.
- Jam produksi.
- PIC produksi.
- Menu yang dibuat.
- Jumlah bowl.
- Bahan yang digunakan.
- Status quality control.
- QR Code yang terhubung dengan batch.

Fitur ini membuat data QR Code lebih valid, bukan hanya menampilkan data menu umum.

### 4.12 Fitur Analytics Scan

Analytics berguna untuk melihat seberapa sering QR Code digunakan oleh pelanggan.

Data analytics:

- Jumlah scan per menu.
- Jumlah scan per hari.
- Lokasi scan secara umum, jika diizinkan oleh pengguna.
- Jam scan terbanyak.
- Menu paling sering dilihat.
- Conversion dari scan ke order.
- Feedback setelah scan.

Analytics dapat digunakan untuk evaluasi marketing, stok, dan pengembangan menu.

### 4.13 Fitur Edukasi Nutrisi

Website juga dapat menjadi media edukasi gaya hidup sehat.

Isi edukasi:

- Penjelasan kalori secara sederhana.
- Penjelasan protein, karbohidrat, lemak, dan serat.
- Tips memilih makanan sehat.
- Informasi porsi seimbang.
- Artikel pendek tentang manfaat bahan tertentu.

Fitur ini mendukung strategi media sosial dan memperkuat brand Salad Kita sebagai bisnis yang edukatif.

## 5. Fitur MVP dan Fitur Pengembangan

### 5.1 Fitur MVP

Fitur MVP adalah fitur minimal yang wajib dibuat lebih dulu agar sistem bisa berjalan.

Prioritas MVP:

1. Halaman scan QR Code.
2. Halaman detail nutrisi produk.
3. Database menu dan bahan.
4. Dashboard admin sederhana.
5. Generator QR Code.
6. Manajemen batch produksi.
7. Validasi QR Code aktif atau tidak.
8. Tampilan mobile-friendly.
9. Feedback pelanggan sederhana.
10. Halaman lokasi dan jadwal food truck.

### 5.2 Fitur Setelah MVP

Fitur pengembangan setelah sistem dasar berjalan:

1. Login pelanggan.
2. Program poin loyalitas.
3. Pemesanan online.
4. Pembayaran digital.
5. Rekomendasi menu berbasis preferensi.
6. Analytics lanjutan.
7. Integrasi WhatsApp untuk notifikasi pesanan.
8. Integrasi Google Maps.
9. Artikel edukasi nutrisi.
10. Export laporan operasional.

## 6. Alur Penggunaan Website

### 6.1 Alur Pelanggan Scan QR Code

```text
Pelanggan membeli Salad Kita
Pelanggan melihat QR Code pada kemasan
Pelanggan scan QR Code menggunakan kamera HP
Website membuka halaman detail produk
Pelanggan melihat informasi nutrisi dan bahan
Pelanggan dapat memberi rating atau feedback
Pelanggan dapat melihat rekomendasi menu atau promo
Selesai
```

### 6.2 Alur Admin Membuat QR Code

```text
Admin login ke dashboard
Admin memilih menu atau membuat menu baru
Admin mengisi data bahan dan nutrisi
Ahli gizi memverifikasi data nutrisi
Admin membuat batch produksi
Admin generate QR Code
Admin preview halaman hasil scan
Admin download QR Code
QR Code dicetak dan ditempel pada kemasan
Selesai
```

### 6.3 Alur Update Data Nutrisi

```text
Ahli gizi atau admin membuka dashboard
Data bahan baku diperbarui
Sistem menghitung ulang estimasi nutrisi menu
Admin melakukan review
Data disimpan sebagai versi baru
QR Code tetap mengarah ke data terbaru yang valid
Selesai
```

## 7. Struktur Halaman Website

### 7.1 Halaman Publik

- Home
- Scan QR Code
- Detail Produk
- Menu Salad Kita
- Lokasi Food Truck
- Promo dan Loyalitas
- Edukasi Nutrisi
- Feedback
- Tentang Salad Kita

### 7.2 Halaman Admin

- Login Admin
- Dashboard
- Menu Management
- Ingredient Management
- Nutrition Database
- Batch Production
- QR Code Generator
- QR Code History
- Scan Analytics
- Feedback Management
- Food Truck Schedule
- Promo Management
- User Management

## 8. Rancangan Data Utama

### 8.1 Tabel Menu

Kolom yang dibutuhkan:

- id_menu
- nama_menu
- deskripsi
- kategori
- harga
- foto_produk
- status_menu
- created_at
- updated_at

### 8.2 Tabel Bahan

Kolom yang dibutuhkan:

- id_bahan
- nama_bahan
- kategori_bahan
- satuan
- kalori_per_satuan
- protein_per_satuan
- karbohidrat_per_satuan
- lemak_per_satuan
- serat_per_satuan
- gula_per_satuan
- sodium_per_satuan
- alergen
- sumber_bahan
- updated_at

### 8.3 Tabel Komposisi Menu

Kolom yang dibutuhkan:

- id_komposisi
- id_menu
- id_bahan
- jumlah
- satuan

### 8.4 Tabel Batch Produksi

Kolom yang dibutuhkan:

- id_batch
- kode_batch
- id_menu
- tanggal_produksi
- jam_produksi
- jumlah_produk
- pic_produksi
- status_quality_control
- catatan_qc

### 8.5 Tabel QR Code

Kolom yang dibutuhkan:

- id_qr
- kode_qr
- id_menu
- id_batch
- url_qr
- status_qr
- tanggal_generate
- expired_at
- created_by

### 8.6 Tabel Feedback

Kolom yang dibutuhkan:

- id_feedback
- id_qr
- rating_rasa
- rating_kesegaran
- rating_porsi
- rating_informasi_nutrisi
- komentar
- created_at

### 8.7 Tabel Scan Log

Kolom yang dibutuhkan:

- id_scan
- id_qr
- waktu_scan
- device_type
- browser
- lokasi_umum
- referrer

## 9. Rekomendasi Teknologi

### 9.1 Frontend

Rekomendasi:

- React Vite
- Tailwind CSS
- HTML5 QR scanner library
- PWA support agar terasa seperti aplikasi mobile

Alasan:

- Ringan dan cepat.
- Cocok untuk tampilan mobile.
- Mudah dikembangkan untuk dashboard admin.
- Dapat dibuat responsive untuk pelanggan dan internal.

### 9.2 Backend

Rekomendasi:

- Node.js dengan Express atau NestJS
- REST API
- JWT untuk autentikasi admin

Alternatif yang lebih sederhana:

- Supabase untuk database, authentication, dan storage.

### 9.3 Database

Rekomendasi:

- PostgreSQL
- Supabase PostgreSQL jika ingin lebih cepat dikembangkan

Alasan:

- Cocok untuk data menu, bahan, batch, QR Code, dan analytics.
- Struktur data jelas dan mudah dibuat relasinya.

### 9.4 Storage

Digunakan untuk:

- Foto produk.
- File QR Code.
- Asset edukasi.

Rekomendasi:

- Supabase Storage
- Cloudinary
- Firebase Storage

### 9.5 Deployment

Rekomendasi:

- Vercel untuk frontend.
- Railway, Render, atau Supabase untuk backend dan database.
- Domain khusus seperti saladkita.id jika bisnis sudah berjalan.

## 10. Prinsip UI dan UX

Website harus dirancang dengan prinsip mobile-first karena mayoritas pelanggan akan mengakses melalui HP setelah scan QR Code.

Prinsip tampilan:

- Cepat dibuka.
- Informasi utama terlihat dalam 3 detik pertama.
- Kalori dan makronutrisi ditampilkan dengan visual card.
- Bahasa sederhana dan tidak terlalu teknis.
- Warna dominan hijau, putih, dan aksen warna segar.
- Tombol besar dan mudah ditekan.
- Tidak memaksa pelanggan login hanya untuk melihat nutrisi.

Prioritas tampilan halaman detail produk:

1. Nama menu dan foto produk.
2. Total kalori.
3. Makronutrisi utama.
4. Bahan dan alergen.
5. Tanggal produksi dan status kesegaran.
6. Rekomendasi atau promo.
7. Feedback.

## 11. Keamanan Sistem

Sistem QR Code Scanner harus tetap aman karena data nutrisi dan menu menjadi bagian penting dari kepercayaan brand.

Kebutuhan keamanan:

- Login admin menggunakan password yang kuat.
- Role access untuk admin, ahli gizi, dan operasional.
- QR Code menggunakan kode unik yang sulit ditebak.
- Validasi input pada semua form.
- Proteksi dari manipulasi data nutrisi.
- Riwayat perubahan data nutrisi.
- Backup database berkala.
- HTTPS wajib digunakan.
- Rate limiting untuk mencegah spam scan atau spam feedback.

## 12. Role dan Hak Akses

| Role | Hak Akses |
| --- | --- |
| Pelanggan | Scan QR, lihat nutrisi, lihat lokasi, beri feedback |
| Staff Operasional | Lihat batch, cek QR, update status produksi terbatas |
| Admin | Kelola menu, bahan, batch, QR, lokasi, promo, feedback |
| Ahli Gizi | Verifikasi dan update data nutrisi |
| Owner | Lihat analytics, laporan, performa menu, dan data penjualan |

## 13. Roadmap Pengembangan

### Tahap 1: Persiapan Konsep

Durasi estimasi: 1 minggu

Output:

- Menentukan fitur MVP.
- Membuat flow sistem.
- Membuat struktur database.
- Membuat wireframe halaman utama.
- Menentukan teknologi yang digunakan.

### Tahap 2: Pengembangan MVP

Durasi estimasi: 2 sampai 4 minggu

Output:

- Halaman scan QR Code.
- Halaman detail produk.
- Dashboard admin dasar.
- CRUD menu dan bahan.
- Generator QR Code.
- Manajemen batch produksi.

### Tahap 3: Uji Coba Internal

Durasi estimasi: 1 minggu

Output:

- Uji scan QR dari beberapa HP.
- Uji validasi data nutrisi.
- Uji pembuatan QR Code.
- Uji tampilan mobile.
- Uji feedback pelanggan.

### Tahap 4: Implementasi Operasional

Durasi estimasi: 1 sampai 2 minggu

Output:

- QR Code dicetak pada kemasan.
- Staff dilatih menggunakan dashboard.
- Ahli gizi memvalidasi data menu.
- Sistem digunakan pada penjualan food truck.

### Tahap 5: Pengembangan Lanjutan

Durasi estimasi: setelah MVP stabil

Output:

- Pemesanan online.
- Loyalitas pengembalian wadah.
- Analytics lanjutan.
- Rekomendasi menu personal.
- Integrasi WhatsApp dan pembayaran digital.

## 14. Indikator Keberhasilan

Website QR Code Scanner dianggap berhasil jika memenuhi indikator berikut:

1. QR Code dapat dipindai dengan lancar pada mayoritas perangkat pelanggan.
2. Halaman detail produk terbuka cepat dan mudah dipahami.
3. Data nutrisi dapat diperbarui secara rutin oleh admin atau ahli gizi.
4. QR Code yang dicetak selalu sesuai dengan menu dan batch produksi.
5. Pelanggan merasa informasi nutrisi lebih transparan.
6. Feedback pelanggan dapat dikumpulkan dan dianalisis.
7. Sistem mendukung operasional food truck tanpa memperlambat pelayanan.
8. Website membantu memperkuat diferensiasi Salad Kita dibandingkan pesaing.

## 15. Risiko dan Solusi

| Risiko | Dampak | Solusi |
| --- | --- | --- |
| QR Code tidak terbaca | Pelanggan gagal melihat informasi nutrisi | Gunakan QR beresolusi tinggi dan sediakan kode manual |
| Data nutrisi tidak akurat | Kepercayaan pelanggan menurun | Wajib ada verifikasi ahli gizi sebelum publish |
| Internet pelanggan lambat | Halaman sulit dibuka | Optimasi ukuran gambar dan gunakan desain ringan |
| Admin salah memilih batch | QR menampilkan data produk yang tidak sesuai | Tambahkan preview dan konfirmasi sebelum QR dicetak |
| Sistem down saat operasional | Proses transparansi terganggu | Gunakan hosting stabil dan backup halaman statis |
| Feedback spam | Data evaluasi tidak valid | Gunakan rate limit dan validasi sederhana |

## 16. Kesimpulan

Website QR Code Scanner Salad Kita perlu diposisikan sebagai sistem strategis, bukan hanya fitur tambahan. Sistem ini mendukung nilai utama bisnis berupa transparansi nutrisi, personalisasi menu, efisiensi operasional, dan peningkatan kepercayaan pelanggan.

Fitur yang paling wajib dikembangkan lebih dulu adalah scan QR Code, halaman detail nutrisi, database menu dan bahan, dashboard admin, generator QR Code, batch produksi, serta feedback pelanggan. Setelah MVP berjalan stabil, sistem dapat dikembangkan menjadi platform yang lebih lengkap dengan fitur pemesanan online, loyalitas pengembalian wadah, analytics lanjutan, dan rekomendasi menu personal.

Dengan perencanaan ini, website QR Code Scanner dapat menjadi pembeda utama Salad Kita dalam industri makanan sehat berbasis food truck, sekaligus menjadi bukti nyata bahwa klaim makanan sehat yang ditawarkan dapat dijelaskan secara transparan kepada pelanggan.
