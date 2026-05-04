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
    { nama_bahan: 'Romaine lettuce', kategori_bahan: 'Sayuran daun', satuan: 'gram', sumber_bahan: 'Petani lokal/pasar sayur', kalori_per_satuan: 0.17, protein_per_satuan: 0.012, karbohidrat_per_satuan: 0.033, lemak_per_satuan: 0.003, serat_per_satuan: 0.021, gula_per_satuan: 0.012, sodium_per_satuan: 0.08, alergen: 'Tidak ada' },
    { nama_bahan: 'Selada merah', kategori_bahan: 'Sayuran daun', satuan: 'gram', sumber_bahan: 'Petani lokal/pasar sayur', kalori_per_satuan: 0.16, protein_per_satuan: 0.013, karbohidrat_per_satuan: 0.023, lemak_per_satuan: 0.002, serat_per_satuan: 0.009, gula_per_satuan: 0.005, sodium_per_satuan: 0.25, alergen: 'Tidak ada' },
    { nama_bahan: 'Tomat ceri', kategori_bahan: 'Sayuran buah', satuan: 'gram', sumber_bahan: 'Petani lokal/pasar sayur', kalori_per_satuan: 0.18, protein_per_satuan: 0.009, karbohidrat_per_satuan: 0.039, lemak_per_satuan: 0.002, serat_per_satuan: 0.012, gula_per_satuan: 0.026, sodium_per_satuan: 0.05, alergen: 'Tidak ada' },
    { nama_bahan: 'Timun', kategori_bahan: 'Sayuran buah', satuan: 'gram', sumber_bahan: 'Petani lokal/pasar sayur', kalori_per_satuan: 0.15, protein_per_satuan: 0.007, karbohidrat_per_satuan: 0.036, lemak_per_satuan: 0.001, serat_per_satuan: 0.005, gula_per_satuan: 0.017, sodium_per_satuan: 0.02, alergen: 'Tidak ada' },
    { nama_bahan: 'Wortel', kategori_bahan: 'Sayuran akar', satuan: 'gram', sumber_bahan: 'Petani lokal/pasar sayur', kalori_per_satuan: 0.41, protein_per_satuan: 0.009, karbohidrat_per_satuan: 0.096, lemak_per_satuan: 0.002, serat_per_satuan: 0.028, gula_per_satuan: 0.047, sodium_per_satuan: 0.69, alergen: 'Tidak ada' },
    { nama_bahan: 'Jagung manis rebus', kategori_bahan: 'Karbohidrat sehat', satuan: 'gram', sumber_bahan: 'Pasar/distributor bahan pangan', kalori_per_satuan: 0.96, protein_per_satuan: 0.034, karbohidrat_per_satuan: 0.210, lemak_per_satuan: 0.015, serat_per_satuan: 0.024, gula_per_satuan: 0.045, sodium_per_satuan: 0.01, alergen: 'Tidak ada' },
    { nama_bahan: 'Dada ayam panggang/rebus', kategori_bahan: 'Protein hewani', satuan: 'gram', sumber_bahan: 'Supplier ayam segar', kalori_per_satuan: 1.65, protein_per_satuan: 0.310, karbohidrat_per_satuan: 0.000, lemak_per_satuan: 0.036, serat_per_satuan: 0.000, gula_per_satuan: 0.000, sodium_per_satuan: 0.74, alergen: 'Tidak ada, kecuali alergi ayam' },
    { nama_bahan: 'Telur rebus', kategori_bahan: 'Protein hewani', satuan: 'gram', sumber_bahan: 'Supplier telur', kalori_per_satuan: 1.55, protein_per_satuan: 0.126, karbohidrat_per_satuan: 0.011, lemak_per_satuan: 0.106, serat_per_satuan: 0.000, gula_per_satuan: 0.011, sodium_per_satuan: 1.24, alergen: 'Telur' },
    { nama_bahan: 'Alpukat', kategori_bahan: 'Lemak sehat', satuan: 'gram', sumber_bahan: 'Pasar buah/distributor buah', kalori_per_satuan: 1.60, protein_per_satuan: 0.020, karbohidrat_per_satuan: 0.085, lemak_per_satuan: 0.147, serat_per_satuan: 0.067, gula_per_satuan: 0.007, sodium_per_satuan: 0.07, alergen: 'Tidak ada' },
    { nama_bahan: 'Edamame rebus', kategori_bahan: 'Protein nabati', satuan: 'gram', sumber_bahan: 'Distributor frozen food/sayur', kalori_per_satuan: 1.21, protein_per_satuan: 0.119, karbohidrat_per_satuan: 0.089, lemak_per_satuan: 0.052, serat_per_satuan: 0.052, gula_per_satuan: 0.022, sodium_per_satuan: 0.06, alergen: 'Kedelai' },
    { nama_bahan: 'Yogurt plain', kategori_bahan: 'Dressing', satuan: 'gram', sumber_bahan: 'Supplier dairy/supermarket', kalori_per_satuan: 0.59, protein_per_satuan: 0.102, karbohidrat_per_satuan: 0.036, lemak_per_satuan: 0.004, serat_per_satuan: 0.000, gula_per_satuan: 0.032, sodium_per_satuan: 0.36, alergen: 'Susu' },
    { nama_bahan: 'Selai kacang tanpa gula', kategori_bahan: 'Dressing', satuan: 'gram', sumber_bahan: 'Supplier bahan kering', kalori_per_satuan: 5.88, protein_per_satuan: 0.250, karbohidrat_per_satuan: 0.200, lemak_per_satuan: 0.500, serat_per_satuan: 0.060, gula_per_satuan: 0.090, sodium_per_satuan: 0.17, alergen: 'Kacang' },
    { nama_bahan: 'Jeruk nipis', kategori_bahan: 'Dressing', satuan: 'gram', sumber_bahan: 'Pasar buah', kalori_per_satuan: 0.30, protein_per_satuan: 0.007, karbohidrat_per_satuan: 0.110, lemak_per_satuan: 0.002, serat_per_satuan: 0.028, gula_per_satuan: 0.017, sodium_per_satuan: 0.02, alergen: 'Tidak ada' },
    { nama_bahan: 'Madu', kategori_bahan: 'Dressing/pemanis alami', satuan: 'gram', sumber_bahan: 'Supplier bahan pangan', kalori_per_satuan: 3.04, protein_per_satuan: 0.003, karbohidrat_per_satuan: 0.824, lemak_per_satuan: 0.000, serat_per_satuan: 0.002, gula_per_satuan: 0.821, sodium_per_satuan: 0.04, alergen: 'Tidak ada' },
    { nama_bahan: 'Bawang putih', kategori_bahan: 'Seasoning', satuan: 'gram', sumber_bahan: 'Pasar sayur', kalori_per_satuan: 1.49, protein_per_satuan: 0.064, karbohidrat_per_satuan: 0.331, lemak_per_satuan: 0.005, serat_per_satuan: 0.021, gula_per_satuan: 0.010, sodium_per_satuan: 0.17, alergen: 'Tidak ada' },
    { nama_bahan: 'Garam', kategori_bahan: 'Seasoning', satuan: 'gram', sumber_bahan: 'Supplier bahan dapur', kalori_per_satuan: 0.00, protein_per_satuan: 0.000, karbohidrat_per_satuan: 0.000, lemak_per_satuan: 0.000, serat_per_satuan: 0.000, gula_per_satuan: 0.000, sodium_per_satuan: 387.58, alergen: 'Tidak ada' },
    { nama_bahan: 'Lada hitam', kategori_bahan: 'Seasoning', satuan: 'gram', sumber_bahan: 'Supplier rempah', kalori_per_satuan: 2.51, protein_per_satuan: 0.104, karbohidrat_per_satuan: 0.640, lemak_per_satuan: 0.033, serat_per_satuan: 0.251, gula_per_satuan: 0.006, sodium_per_satuan: 0.20, alergen: 'Tidak ada' },
  ];

  const builderMetadata = {
    'Romaine lettuce': { kategori_builder: 'Base', porsi_default: 70, harga_tambahan: 0, visual_label: 'BS', visual_color: '#16a34a' },
    'Selada merah': { kategori_builder: 'Base', porsi_default: 70, harga_tambahan: 0, visual_label: 'BS', visual_color: '#65a30d' },
    'Jagung manis rebus': { kategori_builder: 'Base', porsi_default: 70, harga_tambahan: 3000, visual_label: 'BS', visual_color: '#eab308' },
    'Dada ayam panggang/rebus': { kategori_builder: 'Protein', porsi_default: 90, harga_tambahan: 8000, visual_label: 'PR', visual_color: '#f97316' },
    'Telur rebus': { kategori_builder: 'Protein', porsi_default: 60, harga_tambahan: 4000, visual_label: 'PR', visual_color: '#f59e0b' },
    'Edamame rebus': { kategori_builder: 'Protein', porsi_default: 45, harga_tambahan: 5000, visual_label: 'PR', visual_color: '#22c55e' },
    'Tomat ceri': { kategori_builder: 'Sayuran', porsi_default: 45, harga_tambahan: 0, visual_label: 'SY', visual_color: '#ef4444' },
    'Timun': { kategori_builder: 'Sayuran', porsi_default: 45, harga_tambahan: 0, visual_label: 'SY', visual_color: '#84cc16' },
    'Wortel': { kategori_builder: 'Sayuran', porsi_default: 45, harga_tambahan: 0, visual_label: 'SY', visual_color: '#f97316' },
    'Alpukat': { kategori_builder: 'Topping', porsi_default: 35, harga_tambahan: 6000, visual_label: 'TP', visual_color: '#15803d' },
    'Selai kacang tanpa gula': { kategori_builder: 'Topping', porsi_default: 15, harga_tambahan: 3000, visual_label: 'TP', visual_color: '#b45309' },
    'Yogurt plain': { kategori_builder: 'Dressing', porsi_default: 25, harga_tambahan: 2000, visual_label: 'DR', visual_color: '#6ee7b7' },
    'Jeruk nipis': { kategori_builder: 'Dressing', porsi_default: 10, harga_tambahan: 0, visual_label: 'DR', visual_color: '#bef264' },
    'Madu': { kategori_builder: 'Dressing', porsi_default: 8, harga_tambahan: 2000, visual_label: 'DR', visual_color: '#facc15' },
    'Bawang putih': { kategori_builder: 'Dressing', porsi_default: 2, harga_tambahan: 0, visual_label: 'DR', visual_color: '#f8fafc' },
    'Garam': { kategori_builder: 'Dressing', porsi_default: 1, harga_tambahan: 0, visual_label: 'DR', visual_color: '#e5e7eb' },
    'Lada hitam': { kategori_builder: 'Dressing', porsi_default: 1, harga_tambahan: 0, visual_label: 'DR', visual_color: '#334155' },
  };

  // Bersihkan data lama agar tidak bentrok foreign key
  await prisma.scanLog.deleteMany();
  await prisma.feedback.deleteMany();
  await prisma.qRCode.deleteMany();
  await prisma.batchProduksi.deleteMany();
  await prisma.komposisiMenu.deleteMany();
  await prisma.menu.deleteMany();
  await prisma.bowlPresetItem.deleteMany();
  await prisma.bowlPreset.deleteMany();
  await prisma.bahanBaku.deleteMany();

  const createdBahan = {};
  for (const bahan of bahanList) {
    const b = await prisma.bahanBaku.create({
      data: {
        ...bahan,
        ...(builderMetadata[bahan.nama_bahan] || {}),
      }
    });
    createdBahan[b.nama_bahan] = b.id;
  }
  console.log(`Created ${Object.keys(createdBahan).length} bahan baku`);

  const presetList = [
    {
      nama: 'High Protein',
      deskripsi: 'Tinggi protein, mendukung aktivitas',
      icon_name: 'Activity',
      urutan: 1,
      items: ['Romaine lettuce', 'Dada ayam panggang/rebus', 'Tomat ceri', 'Timun', 'Wortel', 'Alpukat', 'Edamame rebus', 'Yogurt plain'],
    },
    {
      nama: 'Low Calorie',
      deskripsi: 'Lebih rendah kalori, ringan dan segar',
      icon_name: 'Leaf',
      urutan: 2,
      items: ['Romaine lettuce', 'Telur rebus', 'Timun', 'Tomat ceri', 'Wortel', 'Jeruk nipis'],
    },
    {
      nama: 'Balanced',
      deskripsi: 'Seimbang nutrisi, praktis dan lezat',
      icon_name: 'Scale',
      urutan: 3,
      items: ['Romaine lettuce', 'Dada ayam panggang/rebus', 'Tomat ceri', 'Timun', 'Wortel', 'Alpukat', 'Yogurt plain', 'Jeruk nipis'],
    },
  ];

  for (const presetData of presetList) {
    const preset = await prisma.bowlPreset.create({
      data: {
        nama: presetData.nama,
        deskripsi: presetData.deskripsi,
        icon_name: presetData.icon_name,
        urutan: presetData.urutan,
      }
    });

    await prisma.bowlPresetItem.createMany({
      data: presetData.items.map((namaBahan, index) => ({
        id_preset: preset.id,
        id_bahan: createdBahan[namaBahan],
        kategori: builderMetadata[namaBahan]?.kategori_builder || 'Topping',
        urutan: index + 1,
      })).filter((item) => item.id_bahan)
    });
  }
  console.log(`Created ${presetList.length} bowl presets`);

  // 3. Buat Menu
  const menuNusantara = await prisma.menu.create({
    data: {
      nama_menu: 'Salad Bowl Nusantara Balanced',
      deskripsi: 'Salad bowl sehat dengan sayuran segar, dada ayam, telur, alpukat, edamame, jagung, dan dressing yogurt kacang jeruk nipis',
      kategori: 'Balanced Meal',
      harga: 55000,
    }
  });

  // 4. Buat Komposisi Menu
  const komposisiList = [
    { id_menu: menuNusantara.id, id_bahan: createdBahan['Romaine lettuce'], jumlah: 50, satuan: 'gram' },
    { id_menu: menuNusantara.id, id_bahan: createdBahan['Selada merah'], jumlah: 30, satuan: 'gram' },
    { id_menu: menuNusantara.id, id_bahan: createdBahan['Tomat ceri'], jumlah: 50, satuan: 'gram' },
    { id_menu: menuNusantara.id, id_bahan: createdBahan['Timun'], jumlah: 50, satuan: 'gram' },
    { id_menu: menuNusantara.id, id_bahan: createdBahan['Wortel'], jumlah: 35, satuan: 'gram' },
    { id_menu: menuNusantara.id, id_bahan: createdBahan['Jagung manis rebus'], jumlah: 40, satuan: 'gram' },
    { id_menu: menuNusantara.id, id_bahan: createdBahan['Dada ayam panggang/rebus'], jumlah: 90, satuan: 'gram' },
    { id_menu: menuNusantara.id, id_bahan: createdBahan['Telur rebus'], jumlah: 50, satuan: 'gram' },
    { id_menu: menuNusantara.id, id_bahan: createdBahan['Alpukat'], jumlah: 40, satuan: 'gram' },
    { id_menu: menuNusantara.id, id_bahan: createdBahan['Edamame rebus'], jumlah: 35, satuan: 'gram' },
    { id_menu: menuNusantara.id, id_bahan: createdBahan['Yogurt plain'], jumlah: 25, satuan: 'gram' },
    { id_menu: menuNusantara.id, id_bahan: createdBahan['Selai kacang tanpa gula'], jumlah: 10, satuan: 'gram' },
    { id_menu: menuNusantara.id, id_bahan: createdBahan['Jeruk nipis'], jumlah: 5, satuan: 'gram' },
    { id_menu: menuNusantara.id, id_bahan: createdBahan['Madu'], jumlah: 5, satuan: 'gram' },
    { id_menu: menuNusantara.id, id_bahan: createdBahan['Bawang putih'], jumlah: 2, satuan: 'gram' },
    { id_menu: menuNusantara.id, id_bahan: createdBahan['Garam'], jumlah: 1, satuan: 'gram' },
    { id_menu: menuNusantara.id, id_bahan: createdBahan['Lada hitam'], jumlah: 0.5, satuan: 'gram' },
  ];

  await prisma.komposisiMenu.createMany({
    data: komposisiList
  });
  console.log(`Menu ${menuNusantara.nama_menu} and composition created`);

  // 5. Buat Batch Produksi
  const batch = await prisma.batchProduksi.create({
    data: {
      kode_batch: 'SK-NUSA-001',
      id_menu: menuNusantara.id,
      jumlah_produk: 50,
      pic_produksi: 'Budi (Staff)',
      status_quality_control: 'PASSED',
    }
  });
  console.log(`Batch ${batch.kode_batch} created`);

  // 6. Buat 1 Dummy QR Code
  const qr = await prisma.qRCode.create({
    data: {
      kode_qr: 'QR-NUSA-001-TEST',
      id_menu: menuNusantara.id,
      id_batch: batch.id,
      url_qr: 'https://saladkita.com/scan/QR-NUSA-001-TEST',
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
