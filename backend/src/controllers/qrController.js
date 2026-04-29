const prisma = require('../config/database');
const QRCode = require('qrcode');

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
