const prisma = require('../config/database');

exports.scanQR = async (req, res) => {
  try {
    const { kode_qr } = req.params;
    
    // 1. Cari QR Code di database
    const qrCode = await prisma.qRCode.findUnique({
      where: { kode_qr },
      include: {
        batch: true,
        menu: {
          include: {
            komposisi: {
              include: {
                bahan: true
              }
            }
          }
        }
      }
    });

    if (!qrCode) {
      return res.status(404).json({ success: false, message: 'QR Code tidak ditemukan atau tidak valid' });
    }

    // Hitung Total Nutrisi (mirip dengan di menuController)
    let totalNutrition = { kalori: 0, protein: 0, karbohidrat: 0, lemak: 0, serat: 0, gula: 0, sodium: 0 };
    if (qrCode.menu && qrCode.menu.komposisi) {
      qrCode.menu.komposisi.forEach(item => {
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
    }

    // 2. Catat Log Scan
    try {
      const uaString = req.headers['user-agent'] || '';
      // Simple parser (in real world use a library like 'ua-parser-js')
      const isMobile = /mobile/i.test(uaString);
      const deviceType = isMobile ? 'Mobile' : 'Desktop';
      
      await prisma.scanLog.create({
        data: {
          id_qr: qrCode.id,
          device_type: deviceType,
          browser: uaString.substring(0, 50), // Truncate just to be safe
          referrer: req.headers.referer || null
        }
      });
    } catch (logErr) {
      console.error('Gagal mencatat scan log:', logErr);
      // Jangan return error ke user, biarkan proses jalan
    }

    // Jika status QR masih DRAFT, ubah jadi ACTIVE karena sudah di-scan
    if (qrCode.status_qr === 'DRAFT') {
      await prisma.qRCode.update({
        where: { id: qrCode.id },
        data: { status_qr: 'AKTIF' }
      });
    }

    res.status(200).json({
      success: true,
      data: {
        qr_info: {
          kode_qr: qrCode.kode_qr,
          tanggal_generate: qrCode.tanggal_generate,
          status: qrCode.status_qr,
          scanned_at: new Date()
        },
        batch_info: {
          kode_batch: qrCode.batch.kode_batch,
          tanggal_produksi: qrCode.batch.tanggal_produksi
        },
        menu: {
          id: qrCode.menu.id,
          nama_menu: qrCode.menu.nama_menu,
          kategori: qrCode.menu.kategori,
          foto_produk: qrCode.menu.foto_produk,
          deskripsi: qrCode.menu.deskripsi,
          total_nutrisi: totalNutrition,
          komposisi: qrCode.menu.komposisi.map(k => ({
            nama_bahan: k.bahan.nama_bahan,
            porsi: k.jumlah,
            satuan: k.satuan,
            kalori: k.bahan.kalori_per_satuan * k.jumlah,
            alergen: k.bahan.alergen
          }))
        }
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
