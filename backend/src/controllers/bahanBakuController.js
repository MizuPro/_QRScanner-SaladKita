const prisma = require('../config/database');

exports.getAllBahanBaku = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', kategori = '' } = req.query;
    const skip = (page - 1) * limit;

    const whereClause = {
      AND: [
        search ? { nama_bahan: { contains: search } } : {},
        kategori ? { kategori_bahan: { contains: kategori } } : {},
      ],
    };

    const bahanBaku = await prisma.bahanBaku.findMany({
      where: whereClause,
      skip: parseInt(skip),
      take: parseInt(limit),
      orderBy: { nama_bahan: 'asc' },
    });

    const total = await prisma.bahanBaku.count({ where: whereClause });

    res.status(200).json({
      success: true,
      data: bahanBaku,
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

exports.getBahanBakuById = async (req, res) => {
  try {
    const { id } = req.params;
    const bahan = await prisma.bahanBaku.findUnique({
      where: { id },
    });

    if (!bahan) {
      return res.status(404).json({ success: false, message: 'Bahan baku tidak ditemukan' });
    }

    res.status(200).json({ success: true, data: bahan });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.createBahanBaku = async (req, res) => {
  try {
    const {
      nama_bahan,
      kategori_bahan,
      kategori_builder,
      satuan,
      porsi_default,
      harga_tambahan,
      foto_bahan,
      visual_label,
      visual_color,
      kalori_per_satuan,
      protein_per_satuan,
      karbohidrat_per_satuan,
      lemak_per_satuan,
      serat_per_satuan,
      gula_per_satuan,
      sodium_per_satuan,
      alergen,
      sumber_bahan,
    } = req.body;

    // Validasi sederhana
    if (!nama_bahan || !satuan) {
      return res.status(400).json({ success: false, message: 'Nama bahan dan satuan wajib diisi' });
    }

    const bahanBaku = await prisma.bahanBaku.create({
      data: {
        nama_bahan,
        kategori_bahan,
        kategori_builder,
        satuan,
        porsi_default: parseFloat(porsi_default || 1),
        harga_tambahan: parseInt(harga_tambahan || 0),
        foto_bahan,
        visual_label,
        visual_color,
        kalori_per_satuan: parseFloat(kalori_per_satuan || 0),
        protein_per_satuan: parseFloat(protein_per_satuan || 0),
        karbohidrat_per_satuan: parseFloat(karbohidrat_per_satuan || 0),
        lemak_per_satuan: parseFloat(lemak_per_satuan || 0),
        serat_per_satuan: parseFloat(serat_per_satuan || 0),
        gula_per_satuan: parseFloat(gula_per_satuan || 0),
        sodium_per_satuan: parseFloat(sodium_per_satuan || 0),
        alergen,
        sumber_bahan,
      },
    });

    res.status(201).json({ success: true, message: 'Bahan baku berhasil ditambahkan', data: bahanBaku });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.updateBahanBaku = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      nama_bahan,
      kategori_bahan,
      kategori_builder,
      satuan,
      porsi_default,
      harga_tambahan,
      foto_bahan,
      visual_label,
      visual_color,
      kalori_per_satuan,
      protein_per_satuan,
      karbohidrat_per_satuan,
      lemak_per_satuan,
      serat_per_satuan,
      gula_per_satuan,
      sodium_per_satuan,
      alergen,
      sumber_bahan,
    } = req.body;

    const existingBahan = await prisma.bahanBaku.findUnique({ where: { id } });
    if (!existingBahan) {
      return res.status(404).json({ success: false, message: 'Bahan baku tidak ditemukan' });
    }

    const updatedBahan = await prisma.bahanBaku.update({
      where: { id },
      data: {
        nama_bahan,
        kategori_bahan,
        kategori_builder,
        satuan,
        porsi_default: porsi_default !== undefined ? parseFloat(porsi_default) : undefined,
        harga_tambahan: harga_tambahan !== undefined ? parseInt(harga_tambahan) : undefined,
        foto_bahan,
        visual_label,
        visual_color,
        kalori_per_satuan: kalori_per_satuan !== undefined ? parseFloat(kalori_per_satuan) : undefined,
        protein_per_satuan: protein_per_satuan !== undefined ? parseFloat(protein_per_satuan) : undefined,
        karbohidrat_per_satuan: karbohidrat_per_satuan !== undefined ? parseFloat(karbohidrat_per_satuan) : undefined,
        lemak_per_satuan: lemak_per_satuan !== undefined ? parseFloat(lemak_per_satuan) : undefined,
        serat_per_satuan: serat_per_satuan !== undefined ? parseFloat(serat_per_satuan) : undefined,
        gula_per_satuan: gula_per_satuan !== undefined ? parseFloat(gula_per_satuan) : undefined,
        sodium_per_satuan: sodium_per_satuan !== undefined ? parseFloat(sodium_per_satuan) : undefined,
        alergen,
        sumber_bahan,
      },
    });

    res.status(200).json({ success: true, message: 'Bahan baku berhasil diperbarui', data: updatedBahan });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.deleteBahanBaku = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if used in compositions
    const countKomposisi = await prisma.komposisiMenu.count({
      where: { id_bahan: id },
    });

    if (countKomposisi > 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Bahan baku ini sedang digunakan dalam komposisi menu dan tidak bisa dihapus.' 
      });
    }

    await prisma.bahanBaku.delete({
      where: { id },
    });

    res.status(200).json({ success: true, message: 'Bahan baku berhasil dihapus' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
