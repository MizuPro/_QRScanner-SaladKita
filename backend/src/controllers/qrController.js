const prisma = require('../config/database');
const QRCode = require('qrcode');

exports.getAllQR = async (req, res) => {
  try {
    const { page = 1, limit = 20, status = '', search = '' } = req.query;
    const currentPage = parseInt(page);
    const pageSize = parseInt(limit);
    const skip = (currentPage - 1) * pageSize;

    const whereClause = {
      AND: [
        status ? { status_qr: status } : {},
        search
          ? {
              OR: [
                { kode_qr: { contains: search } },
                { menu: { is: { nama_menu: { contains: search } } } },
                { batch: { is: { kode_batch: { contains: search } } } },
              ],
            }
          : {},
      ],
    };

    const [qrs, total] = await Promise.all([
      prisma.qRCode.findMany({
        where: whereClause,
        skip,
        take: pageSize,
        orderBy: { tanggal_generate: 'desc' },
        include: {
          menu: {
            select: {
              id: true,
              nama_menu: true,
              kategori: true,
            },
          },
          batch: {
            select: {
              id: true,
              kode_batch: true,
              tanggal_produksi: true,
            },
          },
          user: {
            select: {
              nama: true,
              role: true,
            },
          },
        },
      }),
      prisma.qRCode.count({ where: whereClause }),
    ]);

    res.status(200).json({
      success: true,
      data: qrs,
      pagination: {
        total,
        page: currentPage,
        limit: pageSize,
        totalPages: Math.ceil(total / pageSize),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.generateQR = async (req, res) => {
  try {
    const { id_batch } = req.body;

    if (!id_batch) {
      return res.status(400).json({ success: false, message: 'ID Batch wajib diisi' });
    }

    const batch = await prisma.batchProduksi.findUnique({
      where: { id: id_batch },
      include: { menu: true }
    });

    if (!batch) {
      return res.status(404).json({ success: false, message: 'Batch tidak ditemukan' });
    }

    // Cek berapa banyak QR yang sudah ada untuk batch ini
    const existingQRCount = await prisma.qRCode.count({
      where: { id_batch }
    });

    // Jumlah yang perlu digenerate adalah sisa dari jumlah produk di batch
    const qtyToGenerate = batch.jumlah_produk - existingQRCount;

    if (qtyToGenerate <= 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Semua QR Code untuk batch ini sudah ter-generate' 
      });
    }

    const newQRs = [];
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const user_id = req.user.id; // Asumsi authMiddleware memasang req.user

    for (let i = 0; i < qtyToGenerate; i++) {
      // Format: SK-BOWL-YYYYMMDD-Random
      const randomHex = Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0').toUpperCase();
      const kode_qr = `SK-BOWL-${dateStr}-${randomHex}`;
      
      // Target URL (Ini bisa disesuaikan dengan URL frontend production nantinya)
      // Menggunakan FRONTEND_URL dari env atau default ke localhost
      const baseUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
      const scanUrl = `${baseUrl}/scan?qr=${kode_qr}`;

      // Generate Base64 QR Image
      const qrDataUrl = await QRCode.toDataURL(scanUrl, {
        errorCorrectionLevel: 'H',
        margin: 2,
        width: 300,
        color: {
          dark: '#000000',
          light: '#ffffff'
        }
      });

      newQRs.push({
        kode_qr,
        id_menu: batch.id_menu,
        id_batch: batch.id,
        url_qr: qrDataUrl, // Menyimpan base64 string
        status_qr: 'DRAFT', // Default saat baru di-generate
        created_by: user_id
      });
    }

    // Insert ke DB
    await prisma.qRCode.createMany({
      data: newQRs
    });

    res.status(201).json({ 
      success: true, 
      message: `${qtyToGenerate} QR Code berhasil di-generate`,
      count: qtyToGenerate
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.getQRByBatch = async (req, res) => {
  try {
    const { id_batch } = req.params;
    const qrs = await prisma.qRCode.findMany({
      where: { id_batch },
      orderBy: { tanggal_generate: 'asc' }
    });
    res.status(200).json({ success: true, data: qrs });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.updateQRStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status_qr } = req.body;
    
    const qr = await prisma.qRCode.update({
      where: { id },
      data: { status_qr }
    });
    res.status(200).json({ success: true, message: 'Status QR diperbarui', data: qr });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
