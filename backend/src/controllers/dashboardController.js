const prisma = require('../config/database');

const startOfDay = (date) => {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
};

const startOfMonth = (date) => {
  const result = new Date(date.getFullYear(), date.getMonth(), 1);
  result.setHours(0, 0, 0, 0);
  return result;
};

const countActiveLocations = async () => {
  try {
    if (prisma.lokasiFoodTruck) {
      return await prisma.lokasiFoodTruck.count({ where: { status: 'AKTIF' } });
    }

    const rows = await prisma.$queryRawUnsafe(
      "SELECT COUNT(*) as count FROM lokasi_food_truck WHERE status = 'AKTIF'"
    );
    return Number(rows?.[0]?.count || 0);
  } catch (error) {
    console.error('Gagal menghitung lokasi aktif:', error.message);
    return 0;
  }
};

exports.getSummary = async (req, res) => {
  try {
    const now = new Date();
    const today = startOfDay(now);
    const monthStart = startOfMonth(now);

    const [
      totalMenu,
      activeMenu,
      totalBahan,
      activeQr,
      draftQr,
      batchToday,
      batchThisMonth,
      totalFeedback,
      feedbackAverage,
      totalScans,
      scansToday,
      activeLocations,
      recentBatches,
    ] = await Promise.all([
      prisma.menu.count(),
      prisma.menu.count({ where: { status_menu: 'AKTIF' } }),
      prisma.bahanBaku.count(),
      prisma.qRCode.count({ where: { status_qr: 'AKTIF' } }),
      prisma.qRCode.count({ where: { status_qr: 'DRAFT' } }),
      prisma.batchProduksi.count({ where: { created_at: { gte: today } } }),
      prisma.batchProduksi.count({ where: { created_at: { gte: monthStart } } }),
      prisma.feedback.count(),
      prisma.feedback.aggregate({
        _avg: {
          rating_rasa: true,
          rating_kesegaran: true,
          rating_porsi: true,
          rating_informasi_nutrisi: true,
        },
      }),
      prisma.scanLog.count(),
      prisma.scanLog.count({ where: { waktu_scan: { gte: today } } }),
      countActiveLocations(),
      prisma.batchProduksi.findMany({
        take: 5,
        orderBy: { created_at: 'desc' },
        include: {
          menu: {
            select: {
              nama_menu: true,
            },
          },
          _count: {
            select: {
              qr_codes: true,
            },
          },
        },
      }),
    ]);

    const avgValues = Object.values(feedbackAverage._avg).filter((value) => value !== null);
    const averageRating =
      avgValues.length > 0
        ? Math.round((avgValues.reduce((sum, value) => sum + value, 0) / avgValues.length) * 10) / 10
        : 0;

    res.status(200).json({
      success: true,
      data: {
        totals: {
          total_menu: totalMenu,
          menu_aktif: activeMenu,
          total_bahan_baku: totalBahan,
          qr_aktif: activeQr,
          qr_draft: draftQr,
          batch_hari_ini: batchToday,
          batch_bulan_ini: batchThisMonth,
          total_feedback: totalFeedback,
          rata_rating_feedback: averageRating,
          total_scan: totalScans,
          scan_hari_ini: scansToday,
          lokasi_aktif: activeLocations,
        },
        recent_batches: recentBatches.map((batch) => ({
          id: batch.id,
          kode_batch: batch.kode_batch,
          menu: batch.menu?.nama_menu || '-',
          jumlah_produk: batch.jumlah_produk,
          qr_generated: batch._count.qr_codes,
          status_quality_control: batch.status_quality_control || 'PENDING',
          created_at: batch.created_at,
        })),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
