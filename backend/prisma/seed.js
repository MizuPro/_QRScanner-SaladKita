const prisma = require('../src/config/database');
const bcrypt = require('bcrypt');

async function main() {
  console.log('Start seeding...');

  // 1. Buat User Admin
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@saladkita.com' },
    update: {},
    create: {
      nama: 'Admin Salad Kita',
      email: 'admin@saladkita.com',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });
  console.log(`Admin created: ${admin.email}`);

  // 2. Buat Bahan Baku
  const bahanList = [
    {
      nama_bahan: 'Selada Romaine',
      kategori_bahan: 'Sayuran',
      satuan: 'gram',
      kalori_per_satuan: 0.17, // 17 kcal per 100g
      protein_per_satuan: 0.012,
      karbohidrat_per_satuan: 0.033,
      lemak_per_satuan: 0.003,
      serat_per_satuan: 0.021,
      sumber_bahan: 'Pengepul Lokal Lembang',
    },
    {
      nama_bahan: 'Dada Ayam Panggang',
      kategori_bahan: 'Protein',
      satuan: 'gram',
      kalori_per_satuan: 1.65, // 165 kcal per 100g
      protein_per_satuan: 0.31,
      karbohidrat_per_satuan: 0,
      lemak_per_satuan: 0.036,
      alergen: 'Tidak ada',
    },
    {
      nama_bahan: 'Tomat Cherry',
      kategori_bahan: 'Sayuran',
      satuan: 'gram',
      kalori_per_satuan: 0.18,
      protein_per_satuan: 0.009,
      karbohidrat_per_satuan: 0.039,
      lemak_per_satuan: 0.002,
    },
    {
      nama_bahan: 'Dressing Caesar',
      kategori_bahan: 'Saus',
      satuan: 'ml',
      kalori_per_satuan: 5.4, // 540 kcal per 100ml
      protein_per_satuan: 0.02,
      karbohidrat_per_satuan: 0.04,
      lemak_per_satuan: 0.58,
      alergen: 'Susu, Telur',
    }
  ];

  const createdBahan = {};
  for (const bahan of bahanList) {
    // Kita buat sederhana, create tanpa ngecek duplicate karena data awal
    const b = await prisma.bahanBaku.create({ data: bahan });
    createdBahan[b.nama_bahan] = b.id;
  }
  console.log(`Created ${Object.keys(createdBahan).length} bahan baku`);

  // 3. Buat Menu
  const menuCaesar = await prisma.menu.create({
    data: {
      nama_menu: 'Chicken Caesar Salad',
      deskripsi: 'Salad klasik dengan ayam panggang dan saus caesar yang creamy.',
      kategori: 'Salad',
      harga: 45000,
    }
  });

  // 4. Buat Komposisi Menu
  await prisma.komposisiMenu.createMany({
    data: [
      { id_menu: menuCaesar.id, id_bahan: createdBahan['Selada Romaine'], jumlah: 150, satuan: 'gram' },
      { id_menu: menuCaesar.id, id_bahan: createdBahan['Dada Ayam Panggang'], jumlah: 100, satuan: 'gram' },
      { id_menu: menuCaesar.id, id_bahan: createdBahan['Tomat Cherry'], jumlah: 50, satuan: 'gram' },
      { id_menu: menuCaesar.id, id_bahan: createdBahan['Dressing Caesar'], jumlah: 30, satuan: 'ml' },
    ]
  });
  console.log(`Menu ${menuCaesar.nama_menu} and composition created`);

  // 5. Buat Batch Produksi
  const batch = await prisma.batchProduksi.create({
    data: {
      kode_batch: 'SK-CHIC-001',
      id_menu: menuCaesar.id,
      jumlah_produk: 50,
      pic_produksi: 'Budi (Staff)',
      status_quality_control: 'PASSED',
    }
  });
  console.log(`Batch ${batch.kode_batch} created`);

  // 6. Buat 1 Dummy QR Code
  const qr = await prisma.qRCode.create({
    data: {
      kode_qr: 'QR-CAE-001-TEST',
      id_menu: menuCaesar.id,
      id_batch: batch.id,
      url_qr: 'https://saladkita.com/scan/QR-CAE-001-TEST',
      status_qr: 'AKTIF',
      created_by: admin.id,
    }
  });
  console.log(`QR Code ${qr.kode_qr} created`);

  console.log('Seeding finished.');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
