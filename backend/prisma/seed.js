const prisma = require('../src/config/database');
const bcrypt = require('bcrypt');

const dayMs = 24 * 60 * 60 * 1000;
const now = new Date();
const daysAgo = (days) => new Date(now.getTime() - days * dayMs);
const hoursFromNow = (hours) => new Date(now.getTime() + hours * 60 * 60 * 1000);

const menuImages = [
  '/uploads/menu/menu-1777467418555.png',
  '/uploads/menu/menu-1777467524816.png',
  '/uploads/menu/menu-1777485266502.png',
];

async function resetDemoData() {
  await prisma.scanLogCustomer.deleteMany();
  await prisma.klaimReward.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.loyaltyPoint.deleteMany();
  await prisma.wadahReturn.deleteMany();
  await prisma.reward.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.scanLog.deleteMany();
  await prisma.feedback.deleteMany();
  await prisma.qRCode.deleteMany();
  await prisma.batchProduksi.deleteMany();
  await prisma.komposisiMenu.deleteMany();
  await prisma.menu.deleteMany();
  await prisma.bowlPresetItem.deleteMany();
  await prisma.bowlPreset.deleteMany();
  await prisma.bahanBaku.deleteMany();
  await prisma.lokasiFoodTruck.deleteMany();
}

async function createIngredients() {
  const bahanList = [
    { nama_bahan: 'Romaine lettuce', kategori_bahan: 'Sayuran daun', kategori_builder: 'Base', satuan: 'gram', porsi_default: 70, harga_tambahan: 0, visual_label: 'BS', visual_color: '#16a34a', sumber_bahan: 'Petani lokal Lembang', kalori_per_satuan: 0.17, protein_per_satuan: 0.012, karbohidrat_per_satuan: 0.033, lemak_per_satuan: 0.003, serat_per_satuan: 0.021, gula_per_satuan: 0.012, sodium_per_satuan: 0.08, alergen: 'Tidak ada' },
    { nama_bahan: 'Selada merah', kategori_bahan: 'Sayuran daun', kategori_builder: 'Base', satuan: 'gram', porsi_default: 70, harga_tambahan: 0, visual_label: 'BS', visual_color: '#65a30d', sumber_bahan: 'Petani lokal Lembang', kalori_per_satuan: 0.16, protein_per_satuan: 0.013, karbohidrat_per_satuan: 0.023, lemak_per_satuan: 0.002, serat_per_satuan: 0.009, gula_per_satuan: 0.005, sodium_per_satuan: 0.25, alergen: 'Tidak ada' },
    { nama_bahan: 'Bayam hijau', kategori_bahan: 'Sayuran daun', kategori_builder: 'Base', satuan: 'gram', porsi_default: 70, harga_tambahan: 0, visual_label: 'BS', visual_color: '#15803d', sumber_bahan: 'Petani lokal Bogor', kalori_per_satuan: 0.23, protein_per_satuan: 0.029, karbohidrat_per_satuan: 0.036, lemak_per_satuan: 0.004, serat_per_satuan: 0.022, gula_per_satuan: 0.004, sodium_per_satuan: 0.79, alergen: 'Tidak ada' },
    { nama_bahan: 'Kale cincang', kategori_bahan: 'Sayuran daun', kategori_builder: 'Base', satuan: 'gram', porsi_default: 60, harga_tambahan: 3000, visual_label: 'BS', visual_color: '#166534', sumber_bahan: 'Petani hidroponik lokal', kalori_per_satuan: 0.49, protein_per_satuan: 0.043, karbohidrat_per_satuan: 0.088, lemak_per_satuan: 0.009, serat_per_satuan: 0.036, gula_per_satuan: 0.023, sodium_per_satuan: 0.38, alergen: 'Tidak ada' },
    { nama_bahan: 'Quinoa matang', kategori_bahan: 'Karbohidrat sehat', kategori_builder: 'Base', satuan: 'gram', porsi_default: 80, harga_tambahan: 7000, visual_label: 'BS', visual_color: '#d6a85a', sumber_bahan: 'Distributor bahan pangan', kalori_per_satuan: 1.20, protein_per_satuan: 0.044, karbohidrat_per_satuan: 0.213, lemak_per_satuan: 0.019, serat_per_satuan: 0.028, gula_per_satuan: 0.009, sodium_per_satuan: 0.07, alergen: 'Tidak ada' },
    { nama_bahan: 'Nasi merah', kategori_bahan: 'Karbohidrat sehat', kategori_builder: 'Base', satuan: 'gram', porsi_default: 80, harga_tambahan: 3000, visual_label: 'BS', visual_color: '#a16207', sumber_bahan: 'Supplier beras lokal', kalori_per_satuan: 1.11, protein_per_satuan: 0.026, karbohidrat_per_satuan: 0.230, lemak_per_satuan: 0.009, serat_per_satuan: 0.018, gula_per_satuan: 0.004, sodium_per_satuan: 0.05, alergen: 'Tidak ada' },
    { nama_bahan: 'Dada ayam panggang/rebus', kategori_bahan: 'Protein hewani', kategori_builder: 'Protein', satuan: 'gram', porsi_default: 90, harga_tambahan: 8000, visual_label: 'PR', visual_color: '#f97316', sumber_bahan: 'Supplier ayam segar', kalori_per_satuan: 1.65, protein_per_satuan: 0.310, karbohidrat_per_satuan: 0, lemak_per_satuan: 0.036, serat_per_satuan: 0, gula_per_satuan: 0, sodium_per_satuan: 0.74, alergen: 'Tidak ada, kecuali alergi ayam' },
    { nama_bahan: 'Telur rebus', kategori_bahan: 'Protein hewani', kategori_builder: 'Protein', satuan: 'gram', porsi_default: 60, harga_tambahan: 4000, visual_label: 'PR', visual_color: '#f59e0b', sumber_bahan: 'Supplier telur', kalori_per_satuan: 1.55, protein_per_satuan: 0.126, karbohidrat_per_satuan: 0.011, lemak_per_satuan: 0.106, serat_per_satuan: 0, gula_per_satuan: 0.011, sodium_per_satuan: 1.24, alergen: 'Telur' },
    { nama_bahan: 'Edamame rebus', kategori_bahan: 'Protein nabati', kategori_builder: 'Protein', satuan: 'gram', porsi_default: 45, harga_tambahan: 5000, visual_label: 'PR', visual_color: '#22c55e', sumber_bahan: 'Distributor frozen food', kalori_per_satuan: 1.21, protein_per_satuan: 0.119, karbohidrat_per_satuan: 0.089, lemak_per_satuan: 0.052, serat_per_satuan: 0.052, gula_per_satuan: 0.022, sodium_per_satuan: 0.06, alergen: 'Kedelai' },
    { nama_bahan: 'Tahu panggang', kategori_bahan: 'Protein nabati', kategori_builder: 'Protein', satuan: 'gram', porsi_default: 80, harga_tambahan: 4000, visual_label: 'PR', visual_color: '#fef3c7', sumber_bahan: 'Produsen tahu lokal', kalori_per_satuan: 0.76, protein_per_satuan: 0.080, karbohidrat_per_satuan: 0.019, lemak_per_satuan: 0.048, serat_per_satuan: 0.003, gula_per_satuan: 0.006, sodium_per_satuan: 0.07, alergen: 'Kedelai' },
    { nama_bahan: 'Tuna suwir', kategori_bahan: 'Protein hewani', kategori_builder: 'Protein', satuan: 'gram', porsi_default: 75, harga_tambahan: 10000, visual_label: 'PR', visual_color: '#64748b', sumber_bahan: 'Supplier ikan segar', kalori_per_satuan: 1.32, protein_per_satuan: 0.290, karbohidrat_per_satuan: 0, lemak_per_satuan: 0.010, serat_per_satuan: 0, gula_per_satuan: 0, sodium_per_satuan: 0.47, alergen: 'Ikan' },
    { nama_bahan: 'Tempe panggang', kategori_bahan: 'Protein nabati', kategori_builder: 'Protein', satuan: 'gram', porsi_default: 70, harga_tambahan: 4000, visual_label: 'PR', visual_color: '#ca8a04', sumber_bahan: 'Produsen tempe lokal', kalori_per_satuan: 1.93, protein_per_satuan: 0.203, karbohidrat_per_satuan: 0.076, lemak_per_satuan: 0.108, serat_per_satuan: 0.014, gula_per_satuan: 0.005, sodium_per_satuan: 0.09, alergen: 'Kedelai' },
    { nama_bahan: 'Tomat ceri', kategori_bahan: 'Sayuran buah', kategori_builder: 'Sayuran', satuan: 'gram', porsi_default: 45, harga_tambahan: 0, visual_label: 'SY', visual_color: '#ef4444', sumber_bahan: 'Petani lokal', kalori_per_satuan: 0.18, protein_per_satuan: 0.009, karbohidrat_per_satuan: 0.039, lemak_per_satuan: 0.002, serat_per_satuan: 0.012, gula_per_satuan: 0.026, sodium_per_satuan: 0.05, alergen: 'Tidak ada' },
    { nama_bahan: 'Timun', kategori_bahan: 'Sayuran buah', kategori_builder: 'Sayuran', satuan: 'gram', porsi_default: 45, harga_tambahan: 0, visual_label: 'SY', visual_color: '#84cc16', sumber_bahan: 'Petani lokal', kalori_per_satuan: 0.15, protein_per_satuan: 0.007, karbohidrat_per_satuan: 0.036, lemak_per_satuan: 0.001, serat_per_satuan: 0.005, gula_per_satuan: 0.017, sodium_per_satuan: 0.02, alergen: 'Tidak ada' },
    { nama_bahan: 'Wortel', kategori_bahan: 'Sayuran akar', kategori_builder: 'Sayuran', satuan: 'gram', porsi_default: 45, harga_tambahan: 0, visual_label: 'SY', visual_color: '#f97316', sumber_bahan: 'Petani lokal', kalori_per_satuan: 0.41, protein_per_satuan: 0.009, karbohidrat_per_satuan: 0.096, lemak_per_satuan: 0.002, serat_per_satuan: 0.028, gula_per_satuan: 0.047, sodium_per_satuan: 0.69, alergen: 'Tidak ada' },
    { nama_bahan: 'Jagung manis rebus', kategori_bahan: 'Sayuran biji', kategori_builder: 'Sayuran', satuan: 'gram', porsi_default: 45, harga_tambahan: 3000, visual_label: 'SY', visual_color: '#eab308', sumber_bahan: 'Pasar/distributor bahan pangan', kalori_per_satuan: 0.96, protein_per_satuan: 0.034, karbohidrat_per_satuan: 0.210, lemak_per_satuan: 0.015, serat_per_satuan: 0.024, gula_per_satuan: 0.045, sodium_per_satuan: 0.01, alergen: 'Tidak ada' },
    { nama_bahan: 'Brokoli kukus', kategori_bahan: 'Sayuran hijau', kategori_builder: 'Sayuran', satuan: 'gram', porsi_default: 45, harga_tambahan: 2000, visual_label: 'SY', visual_color: '#15803d', sumber_bahan: 'Petani lokal', kalori_per_satuan: 0.35, protein_per_satuan: 0.024, karbohidrat_per_satuan: 0.072, lemak_per_satuan: 0.004, serat_per_satuan: 0.033, gula_per_satuan: 0.014, sodium_per_satuan: 0.41, alergen: 'Tidak ada' },
    { nama_bahan: 'Paprika merah', kategori_bahan: 'Sayuran buah', kategori_builder: 'Sayuran', satuan: 'gram', porsi_default: 35, harga_tambahan: 2000, visual_label: 'SY', visual_color: '#dc2626', sumber_bahan: 'Petani lokal', kalori_per_satuan: 0.31, protein_per_satuan: 0.010, karbohidrat_per_satuan: 0.060, lemak_per_satuan: 0.003, serat_per_satuan: 0.021, gula_per_satuan: 0.042, sodium_per_satuan: 0.04, alergen: 'Tidak ada' },
    { nama_bahan: 'Alpukat', kategori_bahan: 'Lemak sehat', kategori_builder: 'Topping', satuan: 'gram', porsi_default: 35, harga_tambahan: 6000, visual_label: 'TP', visual_color: '#15803d', sumber_bahan: 'Pasar buah/distributor buah', kalori_per_satuan: 1.60, protein_per_satuan: 0.020, karbohidrat_per_satuan: 0.085, lemak_per_satuan: 0.147, serat_per_satuan: 0.067, gula_per_satuan: 0.007, sodium_per_satuan: 0.07, alergen: 'Tidak ada' },
    { nama_bahan: 'Biji bunga matahari', kategori_bahan: 'Topping biji', kategori_builder: 'Topping', satuan: 'gram', porsi_default: 12, harga_tambahan: 3000, visual_label: 'TP', visual_color: '#854d0e', sumber_bahan: 'Supplier bahan kering', kalori_per_satuan: 5.84, protein_per_satuan: 0.209, karbohidrat_per_satuan: 0.200, lemak_per_satuan: 0.515, serat_per_satuan: 0.086, gula_per_satuan: 0.026, sodium_per_satuan: 0.09, alergen: 'Biji-bijian' },
    { nama_bahan: 'Kacang almond', kategori_bahan: 'Topping kacang', kategori_builder: 'Topping', satuan: 'gram', porsi_default: 12, harga_tambahan: 5000, visual_label: 'TP', visual_color: '#92400e', sumber_bahan: 'Supplier bahan kering', kalori_per_satuan: 5.79, protein_per_satuan: 0.212, karbohidrat_per_satuan: 0.216, lemak_per_satuan: 0.499, serat_per_satuan: 0.125, gula_per_satuan: 0.044, sodium_per_satuan: 0.01, alergen: 'Kacang pohon' },
    { nama_bahan: 'Cranberry kering', kategori_bahan: 'Topping buah', kategori_builder: 'Topping', satuan: 'gram', porsi_default: 15, harga_tambahan: 3000, visual_label: 'TP', visual_color: '#be123c', sumber_bahan: 'Supplier bahan kering', kalori_per_satuan: 3.08, protein_per_satuan: 0.001, karbohidrat_per_satuan: 0.828, lemak_per_satuan: 0.011, serat_per_satuan: 0.053, gula_per_satuan: 0.650, sodium_per_satuan: 0.03, alergen: 'Tidak ada' },
    { nama_bahan: 'Keju feta', kategori_bahan: 'Topping dairy', kategori_builder: 'Topping', satuan: 'gram', porsi_default: 20, harga_tambahan: 6000, visual_label: 'TP', visual_color: '#f8fafc', sumber_bahan: 'Supplier dairy', kalori_per_satuan: 2.64, protein_per_satuan: 0.142, karbohidrat_per_satuan: 0.041, lemak_per_satuan: 0.214, serat_per_satuan: 0, gula_per_satuan: 0.041, sodium_per_satuan: 11.16, alergen: 'Susu' },
    { nama_bahan: 'Keripik tortilla panggang', kategori_bahan: 'Topping renyah', kategori_builder: 'Topping', satuan: 'gram', porsi_default: 15, harga_tambahan: 3000, visual_label: 'TP', visual_color: '#facc15', sumber_bahan: 'Supplier bahan kering', kalori_per_satuan: 4.88, protein_per_satuan: 0.071, karbohidrat_per_satuan: 0.630, lemak_per_satuan: 0.230, serat_per_satuan: 0.054, gula_per_satuan: 0.010, sodium_per_satuan: 4.50, alergen: 'Tidak ada' },
    { nama_bahan: 'Yogurt plain', kategori_bahan: 'Dressing', kategori_builder: 'Dressing', satuan: 'gram', porsi_default: 25, harga_tambahan: 2000, visual_label: 'DR', visual_color: '#6ee7b7', sumber_bahan: 'Supplier dairy', kalori_per_satuan: 0.59, protein_per_satuan: 0.102, karbohidrat_per_satuan: 0.036, lemak_per_satuan: 0.004, serat_per_satuan: 0, gula_per_satuan: 0.032, sodium_per_satuan: 0.36, alergen: 'Susu' },
    { nama_bahan: 'Jeruk nipis', kategori_bahan: 'Dressing', kategori_builder: 'Dressing', satuan: 'gram', porsi_default: 10, harga_tambahan: 0, visual_label: 'DR', visual_color: '#bef264', sumber_bahan: 'Pasar buah', kalori_per_satuan: 0.30, protein_per_satuan: 0.007, karbohidrat_per_satuan: 0.110, lemak_per_satuan: 0.002, serat_per_satuan: 0.028, gula_per_satuan: 0.017, sodium_per_satuan: 0.02, alergen: 'Tidak ada' },
    { nama_bahan: 'Madu', kategori_bahan: 'Dressing/pemanis alami', kategori_builder: 'Dressing', satuan: 'gram', porsi_default: 8, harga_tambahan: 2000, visual_label: 'DR', visual_color: '#facc15', sumber_bahan: 'Supplier bahan pangan', kalori_per_satuan: 3.04, protein_per_satuan: 0.003, karbohidrat_per_satuan: 0.824, lemak_per_satuan: 0, serat_per_satuan: 0.002, gula_per_satuan: 0.821, sodium_per_satuan: 0.04, alergen: 'Tidak ada' },
    { nama_bahan: 'Balsamic vinaigrette', kategori_bahan: 'Dressing', kategori_builder: 'Dressing', satuan: 'gram', porsi_default: 20, harga_tambahan: 3000, visual_label: 'DR', visual_color: '#7f1d1d', sumber_bahan: 'Supplier bahan impor', kalori_per_satuan: 0.88, protein_per_satuan: 0.002, karbohidrat_per_satuan: 0.175, lemak_per_satuan: 0.018, serat_per_satuan: 0, gula_per_satuan: 0.125, sodium_per_satuan: 3.50, alergen: 'Tidak ada' },
    { nama_bahan: 'Olive oil lemon', kategori_bahan: 'Dressing', kategori_builder: 'Dressing', satuan: 'gram', porsi_default: 18, harga_tambahan: 4000, visual_label: 'DR', visual_color: '#a3e635', sumber_bahan: 'Supplier bahan pangan', kalori_per_satuan: 6.20, protein_per_satuan: 0, karbohidrat_per_satuan: 0.010, lemak_per_satuan: 0.680, serat_per_satuan: 0, gula_per_satuan: 0, sodium_per_satuan: 0.05, alergen: 'Tidak ada' },
    { nama_bahan: 'Sesame ginger', kategori_bahan: 'Dressing', kategori_builder: 'Dressing', satuan: 'gram', porsi_default: 20, harga_tambahan: 4000, visual_label: 'DR', visual_color: '#b45309', sumber_bahan: 'Dapur Salad Kita', kalori_per_satuan: 1.95, protein_per_satuan: 0.013, karbohidrat_per_satuan: 0.108, lemak_per_satuan: 0.160, serat_per_satuan: 0.004, gula_per_satuan: 0.070, sodium_per_satuan: 5.80, alergen: 'Wijen, kedelai' },
  ];

  const createdBahan = {};
  for (const bahan of bahanList) {
    const result = await prisma.bahanBaku.create({ data: bahan });
    createdBahan[result.nama_bahan] = result;
  }

  return createdBahan;
}

async function createBowlPresets(createdBahan) {
  const presetList = [
    { nama: 'High Protein', deskripsi: 'Protein tinggi untuk aktivitas padat.', icon_name: 'Activity', urutan: 1, items: ['Romaine lettuce', 'Quinoa matang', 'Dada ayam panggang/rebus', 'Tuna suwir', 'Edamame rebus', 'Brokoli kukus', 'Alpukat', 'Yogurt plain'] },
    { nama: 'Low Calorie', deskripsi: 'Ringan, segar, dan rendah kalori.', icon_name: 'Leaf', urutan: 2, items: ['Selada merah', 'Bayam hijau', 'Telur rebus', 'Timun', 'Tomat ceri', 'Wortel', 'Jeruk nipis'] },
    { nama: 'Balanced', deskripsi: 'Komposisi seimbang untuk makan siang praktis.', icon_name: 'Scale', urutan: 3, items: ['Romaine lettuce', 'Nasi merah', 'Dada ayam panggang/rebus', 'Tomat ceri', 'Timun', 'Alpukat', 'Biji bunga matahari', 'Olive oil lemon'] },
    { nama: 'Plant Powered', deskripsi: 'Pilihan nabati dengan serat dan protein lengkap.', icon_name: 'Sprout', urutan: 4, items: ['Kale cincang', 'Quinoa matang', 'Tempe panggang', 'Tahu panggang', 'Brokoli kukus', 'Paprika merah', 'Kacang almond', 'Sesame ginger'] },
  ];

  for (const presetData of presetList) {
    const preset = await prisma.bowlPreset.create({
      data: {
        nama: presetData.nama,
        deskripsi: presetData.deskripsi,
        icon_name: presetData.icon_name,
        urutan: presetData.urutan,
      },
    });

    await prisma.bowlPresetItem.createMany({
      data: presetData.items
        .map((namaBahan, index) => {
          const bahan = createdBahan[namaBahan];
          if (!bahan) return null;
          return {
            id_preset: preset.id,
            id_bahan: bahan.id,
            kategori: bahan.kategori_builder || 'Topping',
            urutan: index + 1,
          };
        })
        .filter(Boolean),
    });
  }
}

async function createMenuWithComposition(menuData, composition, createdBahan) {
  const menu = await prisma.menu.create({ data: menuData });

  await prisma.komposisiMenu.createMany({
    data: composition
      .map(([namaBahan, jumlah]) => {
        const bahan = createdBahan[namaBahan];
        if (!bahan) return null;
        return {
          id_menu: menu.id,
          id_bahan: bahan.id,
          jumlah,
          satuan: bahan.satuan,
        };
      })
      .filter(Boolean),
  });

  return menu;
}

async function createMenus(createdBahan) {
  const menus = [];

  menus.push(await createMenuWithComposition({
    nama_menu: 'Salad Bowl Nusantara Balanced',
    deskripsi: 'Salad bowl lengkap dengan ayam, telur, alpukat, edamame, sayuran segar, dan dressing yogurt.',
    kategori: 'Balanced Meal',
    harga: 55000,
    foto_produk: menuImages[0],
    status_menu: 'AKTIF',
  }, [
    ['Romaine lettuce', 60], ['Selada merah', 35], ['Dada ayam panggang/rebus', 90], ['Telur rebus', 50], ['Tomat ceri', 45], ['Timun', 45], ['Wortel', 35], ['Jagung manis rebus', 35], ['Alpukat', 35], ['Edamame rebus', 35], ['Yogurt plain', 25], ['Jeruk nipis', 5],
  ], createdBahan));

  menus.push(await createMenuWithComposition({
    nama_menu: 'High Protein Chicken Bowl',
    deskripsi: 'Menu tinggi protein dengan ayam panggang, quinoa, edamame, brokoli, dan dressing yogurt.',
    kategori: 'High Protein',
    harga: 62000,
    foto_produk: menuImages[1],
    status_menu: 'AKTIF',
  }, [
    ['Romaine lettuce', 55], ['Quinoa matang', 80], ['Dada ayam panggang/rebus', 120], ['Edamame rebus', 45], ['Brokoli kukus', 55], ['Paprika merah', 30], ['Biji bunga matahari', 12], ['Yogurt plain', 25],
  ], createdBahan));

  menus.push(await createMenuWithComposition({
    nama_menu: 'Low Calorie Fresh Bowl',
    deskripsi: 'Bowl ringan dengan sayuran segar, telur rebus, dan dressing jeruk nipis.',
    kategori: 'Low Calorie',
    harga: 43000,
    foto_produk: menuImages[2],
    status_menu: 'AKTIF',
  }, [
    ['Selada merah', 65], ['Bayam hijau', 45], ['Telur rebus', 60], ['Timun', 60], ['Tomat ceri', 45], ['Wortel', 35], ['Jeruk nipis', 10],
  ], createdBahan));

  menus.push(await createMenuWithComposition({
    nama_menu: 'Plant Powered Tempe Bowl',
    deskripsi: 'Bowl nabati dengan tempe, tahu, quinoa, sayuran hijau, dan sesame ginger.',
    kategori: 'Plant Based',
    harga: 52000,
    foto_produk: menuImages[0],
    status_menu: 'AKTIF',
  }, [
    ['Kale cincang', 55], ['Quinoa matang', 70], ['Tempe panggang', 70], ['Tahu panggang', 70], ['Brokoli kukus', 50], ['Paprika merah', 35], ['Kacang almond', 12], ['Sesame ginger', 20],
  ], createdBahan));

  menus.push(await createMenuWithComposition({
    nama_menu: 'Tuna Avocado Bowl',
    deskripsi: 'Bowl segar dengan tuna suwir, alpukat, sayuran renyah, dan balsamic vinaigrette.',
    kategori: 'Premium Protein',
    harga: 68000,
    foto_produk: menuImages[1],
    status_menu: 'AKTIF',
  }, [
    ['Bayam hijau', 55], ['Nasi merah', 70], ['Tuna suwir', 85], ['Alpukat', 40], ['Timun', 45], ['Tomat ceri', 45], ['Keju feta', 18], ['Balsamic vinaigrette', 20],
  ], createdBahan));

  menus.push(await createMenuWithComposition({
    nama_menu: 'Seasonal Crunch Bowl',
    deskripsi: 'Menu musiman dengan topping renyah dan dressing lemon.',
    kategori: 'Seasonal',
    harga: 49000,
    foto_produk: menuImages[2],
    status_menu: 'NONAKTIF',
  }, [
    ['Romaine lettuce', 60], ['Jagung manis rebus', 45], ['Paprika merah', 35], ['Keripik tortilla panggang', 15], ['Cranberry kering', 12], ['Olive oil lemon', 18],
  ], createdBahan));

  return menus;
}

async function createBatchesQrFeedback(admin, menus) {
  const batchData = [
    { kode_batch: 'SK-NUSA-001', menu: menus[0], jumlah_produk: 50, pic_produksi: 'Budi (Staff)', status_quality_control: 'PASSED', created_at: daysAgo(0) },
    { kode_batch: 'SK-PROT-001', menu: menus[1], jumlah_produk: 35, pic_produksi: 'Sari (Staff)', status_quality_control: 'PASSED', created_at: daysAgo(0) },
    { kode_batch: 'SK-FRESH-001', menu: menus[2], jumlah_produk: 40, pic_produksi: 'Dina (Staff)', status_quality_control: 'PASSED', created_at: daysAgo(2) },
    { kode_batch: 'SK-PLANT-001', menu: menus[3], jumlah_produk: 30, pic_produksi: 'Raka (Staff)', status_quality_control: 'REVIEW', created_at: daysAgo(5) },
  ];

  const batches = [];
  for (const item of batchData) {
    batches.push(await prisma.batchProduksi.create({
      data: {
        kode_batch: item.kode_batch,
        id_menu: item.menu.id,
        jumlah_produk: item.jumlah_produk,
        pic_produksi: item.pic_produksi,
        status_quality_control: item.status_quality_control,
        catatan_qc: item.status_quality_control === 'PASSED' ? 'Suhu, rasa, dan kemasan sesuai standar.' : 'Menunggu pengecekan akhir.',
        tanggal_produksi: item.created_at,
        jam_produksi: item.created_at,
        created_at: item.created_at,
      },
    }));
  }

  const qrRows = [
    { kode_qr: 'QR-NUSA-001-001', batch: batches[0], menu: menus[0], status_qr: 'AKTIF' },
    { kode_qr: 'QR-NUSA-001-002', batch: batches[0], menu: menus[0], status_qr: 'AKTIF' },
    { kode_qr: 'QR-PROT-001-001', batch: batches[1], menu: menus[1], status_qr: 'AKTIF' },
    { kode_qr: 'QR-PROT-001-DRAFT', batch: batches[1], menu: menus[1], status_qr: 'DRAFT' },
    { kode_qr: 'QR-FRESH-001-001', batch: batches[2], menu: menus[2], status_qr: 'AKTIF' },
    { kode_qr: 'QR-PLANT-001-DRAFT', batch: batches[3], menu: menus[3], status_qr: 'DRAFT' },
  ];

  const qrs = [];
  for (const item of qrRows) {
    qrs.push(await prisma.qRCode.create({
      data: {
        kode_qr: item.kode_qr,
        id_menu: item.menu.id,
        id_batch: item.batch.id,
        url_qr: `https://saladkita.com/scan/${item.kode_qr}`,
        status_qr: item.status_qr,
        expired_at: hoursFromNow(72),
        created_by: admin.id,
      },
    }));
  }

  await prisma.scanLog.createMany({
    data: [
      { id_qr: qrs[0].id, waktu_scan: daysAgo(0), device_type: 'Mobile', browser: 'Chrome', lokasi_umum: 'Jakarta Selatan', referrer: 'QR kemasan' },
      { id_qr: qrs[0].id, waktu_scan: daysAgo(0), device_type: 'Mobile', browser: 'Safari', lokasi_umum: 'Jakarta Selatan', referrer: 'QR kemasan' },
      { id_qr: qrs[1].id, waktu_scan: daysAgo(1), device_type: 'Desktop', browser: 'Edge', lokasi_umum: 'Jakarta Pusat', referrer: 'Admin preview' },
      { id_qr: qrs[2].id, waktu_scan: daysAgo(1), device_type: 'Mobile', browser: 'Chrome', lokasi_umum: 'Tangerang', referrer: 'QR kemasan' },
      { id_qr: qrs[4].id, waktu_scan: daysAgo(2), device_type: 'Mobile', browser: 'Chrome', lokasi_umum: 'Bekasi', referrer: 'QR kemasan' },
    ],
  });

  await prisma.feedback.createMany({
    data: [
      { id_qr: qrs[0].id, rating_rasa: 5, rating_kesegaran: 5, rating_porsi: 4, rating_informasi_nutrisi: 5, komentar: 'Rasa segar dan informasi nutrisi mudah dibaca.', created_at: daysAgo(0) },
      { id_qr: qrs[1].id, rating_rasa: 4, rating_kesegaran: 5, rating_porsi: 4, rating_informasi_nutrisi: 4, komentar: 'Porsi pas untuk makan siang.', created_at: daysAgo(1) },
      { id_qr: qrs[2].id, rating_rasa: 5, rating_kesegaran: 4, rating_porsi: 5, rating_informasi_nutrisi: 5, komentar: 'Proteinnya terasa cukup.', created_at: daysAgo(1) },
      { id_qr: qrs[4].id, rating_rasa: 4, rating_kesegaran: 4, rating_porsi: 4, rating_informasi_nutrisi: 5, komentar: 'Ringan dan cocok untuk sore.', created_at: daysAgo(2) },
    ],
  });

  return qrs;
}

async function createLocations() {
  await prisma.lokasiFoodTruck.createMany({
    data: [
      { nama: 'Salad Kita Sudirman', alamat: 'Jl. Jenderal Sudirman Kav. 52-53, Jakarta Selatan', latitude: -6.2247, longitude: 106.8099, jadwal: 'Senin-Jumat, 07:00 - 14:00', status: 'AKTIF' },
      { nama: 'Salad Kita Kemang', alamat: 'Jl. Kemang Raya No. 12, Jakarta Selatan', latitude: -6.2607, longitude: 106.8117, jadwal: 'Senin-Sabtu, 10:00 - 20:00', status: 'AKTIF' },
      { nama: 'Salad Kita BSD', alamat: 'Green Office Park, BSD City, Tangerang Selatan', latitude: -6.3017, longitude: 106.6522, jadwal: 'Senin-Jumat, 08:00 - 16:00', status: 'AKTIF' },
      { nama: 'Salad Kita Bekasi', alamat: 'Summarecon Mall Bekasi area parkir barat', latitude: -6.2267, longitude: 107.0005, jadwal: 'Sabtu-Minggu, 09:00 - 18:00', status: 'TUTUP' },
    ],
  });
}

async function createCustomerLoyaltyOrders(menus, qrs) {
  const hashedPassword = await bcrypt.hash('customer123', 10);
  const customer = await prisma.customer.create({
    data: {
      nama: 'Ani Sehat',
      email: 'ani.sehat@example.com',
      password: hashedPassword,
      preferensi_diet: 'Balanced, high protein',
      alergen_personal: 'Tidak ada',
    },
  });

  await prisma.reward.createMany({
    data: [
      { nama_reward: 'Potongan Rp 15.000', deskripsi: 'Voucher potongan harga untuk pembelian berikutnya.', poin_diperlukan: 1500, stok: 25, aktif: true },
      { nama_reward: 'Free Topping Premium', deskripsi: 'Tambahan alpukat, almond, atau biji bunga matahari.', poin_diperlukan: 500, stok: 40, aktif: true },
      { nama_reward: 'Free Dressing', deskripsi: 'Tambahan dressing pilihan tanpa biaya.', poin_diperlukan: 300, stok: 50, aktif: true },
      { nama_reward: 'Tumbler Salad Kita', deskripsi: 'Tumbler reusable untuk pelanggan loyal.', poin_diperlukan: 5000, stok: 8, aktif: true },
      { nama_reward: 'Free Delivery 5 KM', deskripsi: 'Gratis ongkir untuk area terdekat food truck.', poin_diperlukan: 1000, stok: 30, aktif: true },
    ],
  });

  await prisma.loyaltyPoint.createMany({
    data: [
      { id_customer: customer.id, poin: 550, jenis: 'EARN', keterangan: 'Pembelian Salad Bowl Nusantara', created_at: daysAgo(14) },
      { id_customer: customer.id, poin: 620, jenis: 'EARN', keterangan: 'Pembelian High Protein Chicken Bowl', created_at: daysAgo(7) },
      { id_customer: customer.id, poin: 250, jenis: 'EARN', keterangan: 'Bonus scan QR nutrisi', created_at: daysAgo(3) },
      { id_customer: customer.id, poin: 300, jenis: 'REDEEM', keterangan: 'Klaim Free Dressing', created_at: daysAgo(2) },
    ],
  });

  await prisma.wadahReturn.createMany({
    data: [
      { id_customer: customer.id, jumlah_wadah: 4, poin_didapat: 200, tanggal: daysAgo(12), dicatat_oleh: 'Sari (Staff)' },
      { id_customer: customer.id, jumlah_wadah: 5, poin_didapat: 250, tanggal: daysAgo(6), dicatat_oleh: 'Budi (Staff)' },
      { id_customer: customer.id, jumlah_wadah: 3, poin_didapat: 150, tanggal: daysAgo(1), dicatat_oleh: 'Dina (Staff)' },
    ],
  });

  const order1 = await prisma.order.create({
    data: {
      id_customer: customer.id,
      kode_order: 'ORD-SK-0001',
      status_order: 'COMPLETED',
      total_harga: 117000,
      metode_pembayaran: 'QRIS',
      pickup_time: daysAgo(7),
      created_at: daysAgo(7),
    },
  });

  const order2 = await prisma.order.create({
    data: {
      id_customer: customer.id,
      kode_order: 'ORD-SK-0002',
      status_order: 'COMPLETED',
      total_harga: 52000,
      metode_pembayaran: 'Debit',
      pickup_time: daysAgo(3),
      is_custom_bowl: true,
      catatan: 'Tanpa madu, dressing dipisah.',
      created_at: daysAgo(3),
    },
  });

  await prisma.orderItem.createMany({
    data: [
      { id_order: order1.id, id_menu: menus[0].id, jumlah: 1, harga_satuan: menus[0].harga, catatan_item: 'Dressing normal' },
      { id_order: order1.id, id_menu: menus[1].id, jumlah: 1, harga_satuan: menus[1].harga, catatan_item: 'Extra protein' },
      { id_order: order2.id, id_menu: menus[3].id, jumlah: 1, harga_satuan: menus[3].harga, catatan_item: 'Custom bowl plant based', custom_detail: JSON.stringify({ preset: 'Plant Powered', tanpa: ['Madu'], extra: ['Alpukat'] }) },
    ],
  });

  await prisma.scanLogCustomer.createMany({
    data: [
      { id_customer: customer.id, id_qr: qrs[0].id, waktu_scan: daysAgo(7) },
      { id_customer: customer.id, id_qr: qrs[2].id, waktu_scan: daysAgo(3) },
    ],
  });
}

async function main() {
  console.log('Start seeding...');

  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@saladkita.com' },
    update: {
      nama: 'Admin Salad Kita',
      password: hashedPassword,
      role: 'ADMIN',
    },
    create: {
      nama: 'Admin Salad Kita',
      email: 'admin@saladkita.com',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  await resetDemoData();

  const createdBahan = await createIngredients();
  await createBowlPresets(createdBahan);
  const menus = await createMenus(createdBahan);
  const qrs = await createBatchesQrFeedback(admin, menus);
  await createLocations();
  await createCustomerLoyaltyOrders(menus, qrs);

  console.log(`Admin ready: ${admin.email}`);
  console.log(`Created ${Object.keys(createdBahan).length} bahan baku`);
  console.log(`Created ${menus.length} menu, 4 batch, ${qrs.length} QR, locations, loyalty, orders, and feedback demo data`);
  console.log('Seeding finished.');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
