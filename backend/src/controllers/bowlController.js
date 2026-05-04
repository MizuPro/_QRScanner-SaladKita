const prisma = require('../config/database');

exports.getPresets = async (req, res) => {
  try {
    const presets = await prisma.bowlPreset.findMany({
      where: { aktif: true },
      orderBy: { urutan: 'asc' },
      include: {
        items: {
          orderBy: { urutan: 'asc' },
          include: {
            bahan: true,
          },
        },
      },
    });

    res.status(200).json({
      success: true,
      data: presets.map((preset) => ({
        id: preset.id,
        nama: preset.nama,
        deskripsi: preset.deskripsi,
        icon_name: preset.icon_name,
        items: preset.items.map((item) => ({
          kategori: item.kategori,
          bahan: item.bahan,
        })),
      })),
    });
  } catch (error) {
    console.error('Error fetching bowl presets:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.previewBowl = async (req, res) => {
  try {
    const { items, size = 'reguler' } = req.body;

    if (!items || !Array.isArray(items)) {
      return res.status(400).json({ success: false, message: 'Invalid items array' });
    }

    const bahanIds = items.map(item => item.id || item);
    const multiplier = size.toLowerCase() === 'large' ? 1.4 : 1;

    const bahanList = await prisma.bahanBaku.findMany({
      where: {
        id: { in: bahanIds }
      }
    });

    let totals = {
      kalori_total: 0,
      protein: 0,
      lemak: 0,
      karbohidrat: 0,
      serat: 0,
      natrium: 0
    };

    bahanList.forEach(bahan => {
      const requestItem = items.find(item => item.id === bahan.id) || {};
      const qty = (requestItem.quantity || bahan.porsi_default || 1) * multiplier;

      totals.kalori_total += (bahan.kalori_per_satuan || 0) * qty;
      totals.protein += (bahan.protein_per_satuan || 0) * qty;
      totals.lemak += (bahan.lemak_per_satuan || 0) * qty;
      totals.karbohidrat += (bahan.karbohidrat_per_satuan || 0) * qty;
      totals.serat += (bahan.serat_per_satuan || 0) * qty;
      totals.natrium += (bahan.sodium_per_satuan || 0) * qty;
    });

    // Rounding
    for (const key in totals) {
      totals[key] = Math.round(totals[key] * 10) / 10;
    }

    res.status(200).json({ success: true, data: totals });
  } catch (error) {
    console.error('Error previewing bowl:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

