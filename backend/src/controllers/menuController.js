const prisma = require('../config/database');

// Helper to calculate nutrition
const calculateNutrition = (komposisi) => {
  let totalNutrition = {
    kalori: 0, protein: 0, karbohidrat: 0, lemak: 0,
    serat: 0, gula: 0, sodium: 0
  };

  if (!komposisi || komposisi.length === 0) return totalNutrition;

  komposisi.forEach(item => {
    // Assuming jumlah is the amount in 'satuan'
    // And kalori_per_satuan in bahan is per 1 unit of that satuan.
    // E.g. if satuan is 'gram', kalori_per_satuan is per 1 gram.
    const qty = item.jumlah;
    const bahan = item.bahan;

    if (bahan) {
      totalNutrition.kalori += (bahan.kalori_per_satuan * qty);
      totalNutrition.protein += (bahan.protein_per_satuan * qty);
      totalNutrition.karbohidrat += (bahan.karbohidrat_per_satuan * qty);
      totalNutrition.lemak += (bahan.lemak_per_satuan * qty);
      totalNutrition.serat += (bahan.serat_per_satuan * qty);
      totalNutrition.gula += (bahan.gula_per_satuan * qty);
      totalNutrition.sodium += (bahan.sodium_per_satuan * qty);
    }
  });

  return totalNutrition;
};

exports.getAllMenu = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', status = '' } = req.query;
    const skip = (page - 1) * limit;

    const whereClause = {
      AND: [
        search ? { nama_menu: { contains: search } } : {},
        status ? { status_menu: status } : {},
      ],
    };

    const menus = await prisma.menu.findMany({
      where: whereClause,
      skip: parseInt(skip),
      take: parseInt(limit),
      orderBy: { created_at: 'desc' },
      include: {
        komposisi: {
          include: {
            bahan: true
          }
        }
      }
    });

    // Calculate nutrition for each menu
    const menusWithNutrition = menus.map(menu => ({
      ...menu,
      total_nutrisi: calculateNutrition(menu.komposisi)
    }));

    const total = await prisma.menu.count({ where: whereClause });

    res.status(200).json({
      success: true,
      data: menusWithNutrition,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.getMenuById = async (req, res) => {
  try {
    const { id } = req.params;
    const menu = await prisma.menu.findUnique({
      where: { id },
      include: {
        komposisi: {
          include: {
            bahan: true
          }
        }
      }
    });

    if (!menu) {
      return res.status(404).json({ success: false, message: 'Menu tidak ditemukan' });
    }

    const total_nutrisi = calculateNutrition(menu.komposisi);

    res.status(200).json({ 
      success: true, 
      data: { ...menu, total_nutrisi } 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.createMenu = async (req, res) => {
  try {
    const { nama_menu, deskripsi, kategori, harga, status_menu } = req.body;
    let foto_produk = null;

    if (req.file) {
      foto_produk = `/uploads/menu/${req.file.filename}`;
    }

    if (!nama_menu || !harga) {
      return res.status(400).json({ success: false, message: 'Nama menu dan harga wajib diisi' });
    }

    const menu = await prisma.menu.create({
      data: {
        nama_menu,
        deskripsi,
        kategori,
        harga: parseFloat(harga),
        status_menu: status_menu || 'AKTIF',
        foto_produk
      },
    });

    res.status(201).json({ success: true, message: 'Menu berhasil ditambahkan', data: menu });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.updateMenu = async (req, res) => {
  try {
    const { id } = req.params;
    const { nama_menu, deskripsi, kategori, harga, status_menu } = req.body;
    
    const existingMenu = await prisma.menu.findUnique({ where: { id } });
    if (!existingMenu) {
      return res.status(404).json({ success: false, message: 'Menu tidak ditemukan' });
    }

    let foto_produk = existingMenu.foto_produk;
    if (req.file) {
      foto_produk = `/uploads/menu/${req.file.filename}`;
      // Note: In a real app, you might want to delete the old file here using fs.unlink
    }

    const updatedMenu = await prisma.menu.update({
      where: { id },
      data: {
        nama_menu,
        deskripsi,
        kategori,
        harga: harga !== undefined ? parseFloat(harga) : undefined,
        status_menu,
        foto_produk
      },
    });

    res.status(200).json({ success: true, message: 'Menu berhasil diperbarui', data: updatedMenu });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.deleteMenu = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if used in batches
    const countBatch = await prisma.batchProduksi.count({
      where: { id_menu: id },
    });

    if (countBatch > 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Menu ini sedang digunakan dalam batch produksi dan tidak bisa dihapus.' 
      });
    }

    await prisma.menu.delete({
      where: { id },
    });

    res.status(200).json({ success: true, message: 'Menu berhasil dihapus' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.manageKomposisi = async (req, res) => {
  try {
    const { id } = req.params; // id menu
    const { komposisi } = req.body; // Array of { id_bahan, jumlah, satuan }

    if (!Array.isArray(komposisi)) {
      return res.status(400).json({ success: false, message: 'Format komposisi tidak valid' });
    }

    const existingMenu = await prisma.menu.findUnique({ where: { id } });
    if (!existingMenu) {
      return res.status(404).json({ success: false, message: 'Menu tidak ditemukan' });
    }

    // Gunakan transaction untuk memastikan integritas data
    await prisma.$transaction(async (tx) => {
      // 1. Hapus semua komposisi lama
      await tx.komposisiMenu.deleteMany({
        where: { id_menu: id }
      });

      // 2. Tambahkan komposisi baru jika ada
      if (komposisi.length > 0) {
        const dataToInsert = komposisi.map(k => ({
          id_menu: id,
          id_bahan: k.id_bahan,
          jumlah: parseFloat(k.jumlah),
          satuan: k.satuan
        }));

        await tx.komposisiMenu.createMany({
          data: dataToInsert
        });
      }
    });

    // Ambil data menu terbaru
    const updatedMenu = await prisma.menu.findUnique({
      where: { id },
      include: {
        komposisi: {
          include: { bahan: true }
        }
      }
    });

    const total_nutrisi = calculateNutrition(updatedMenu.komposisi);

    res.status(200).json({ 
      success: true, 
      message: 'Komposisi berhasil diperbarui', 
      data: { ...updatedMenu, total_nutrisi }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
