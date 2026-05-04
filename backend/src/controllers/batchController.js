const prisma = require('../config/database');

exports.getAllBatch = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const batches = await prisma.batchProduksi.findMany({
      skip: parseInt(skip),
      take: parseInt(limit),
      orderBy: { created_at: 'desc' },
      include: {
        menu: {
          select: { nama_menu: true }
        },
        _count: {
          select: { qr_codes: true }
        }
      }
    });

    const total = await prisma.batchProduksi.count();

    res.status(200).json({
      success: true,
      data: batches,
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

exports.getBatchById = async (req, res) => {
  try {
    const { id } = req.params;
    const batch = await prisma.batchProduksi.findUnique({
      where: { id },
      include: {
        menu: true,
        qr_codes: {
          orderBy: { tanggal_generate: 'desc' }
        }
      }
    });

    if (!batch) {
      return res.status(404).json({ success: false, message: 'Batch tidak ditemukan' });
    }

    res.status(200).json({ success: true, data: batch });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.createBatch = async (req, res) => {
  try {
    const { id_menu, jumlah_produk, pic_produksi } = req.body;

    if (!id_menu || !jumlah_produk) {
      return res.status(400).json({ success: false, message: 'ID Menu dan Jumlah Produk wajib diisi' });
    }

    // Generate kode batch unik: BATCH-YYYYMMDD-RandomHex
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randomHex = Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0').toUpperCase();
    const kode_batch = `BATCH-${dateStr}-${randomHex}`;

    const batch = await prisma.batchProduksi.create({
      data: {
        kode_batch,
        id_menu,
        jumlah_produk: parseInt(jumlah_produk),
        pic_produksi,
        status_quality_control: 'PENDING'
      },
      include: {
        menu: { select: { nama_menu: true } }
      }
    });

    res.status(201).json({ success: true, message: 'Batch berhasil dibuat', data: batch });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.updateBatchQC = async (req, res) => {
  try {
    const { id } = req.params;
    const { status_quality_control, catatan_qc } = req.body;

    const existingBatch = await prisma.batchProduksi.findUnique({ where: { id } });
    if (!existingBatch) {
      return res.status(404).json({ success: false, message: 'Batch tidak ditemukan' });
    }

    const updatedBatch = await prisma.batchProduksi.update({
      where: { id },
      data: {
        status_quality_control,
        catatan_qc
      },
    });

    res.status(200).json({ success: true, message: 'Status QC berhasil diperbarui', data: updatedBatch });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
