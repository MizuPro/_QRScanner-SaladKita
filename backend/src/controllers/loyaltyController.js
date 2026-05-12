const prisma = require('../config/database');

const POINTS_PER_SCAN = 10;
const POINTS_PER_CONTAINER = 25;
const RUPIAH_PER_POINT = 10;

const formatDate = (date, options = {}) => {
  if (!date) return '-';

  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
    ...options,
  }).format(new Date(date));
};

const formatTime = (date) => {
  if (!date) return '-';

  return new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Jakarta',
  }).format(new Date(date));
};

const calculateNutrition = (komposisi = []) => {
  return komposisi.reduce((total, item) => {
    const bahan = item.bahan;
    const qty = item.jumlah || 0;

    if (!bahan) return total;

    return {
      kalori: total.kalori + (bahan.kalori_per_satuan * qty),
      protein: total.protein + (bahan.protein_per_satuan * qty),
      karbohidrat: total.karbohidrat + (bahan.karbohidrat_per_satuan * qty),
      lemak: total.lemak + (bahan.lemak_per_satuan * qty),
    };
  }, { kalori: 0, protein: 0, karbohidrat: 0, lemak: 0 });
};

const getLevel = (points) => {
  if (points >= 5000) {
    return { name: 'Hijau Lestari', current: 5000, next: 5000, label: 'Level 4' };
  }

  if (points >= 2000) {
    return { name: 'Hijau Sehat', current: 2000, next: 5000, label: 'Level 3' };
  }

  if (points >= 750) {
    return { name: 'Tunas Hijau', current: 750, next: 2000, label: 'Level 2' };
  }

  return { name: 'Teman Salad', current: 0, next: 750, label: 'Level 1' };
};

const buildProgress = (points, level) => {
  if (level.next === level.current) return 100;

  return Math.min(100, Math.round(((points - level.current) / (level.next - level.current)) * 100));
};

const mapScanHistory = (scanLogs) => {
  return scanLogs.map((scan) => {
    const menu = scan.qr_code?.menu;
    const nutrition = calculateNutrition(menu?.komposisi || []);

    return {
      id: scan.id,
      nama: menu?.nama_menu || 'Menu tidak tersedia',
      tanggal: formatDate(scan.waktu_scan),
      waktu: formatTime(scan.waktu_scan),
      kalori: Math.round(nutrition.kalori || 0),
      status: scan.qr_code?.status_qr || 'AKTIF',
      foto: menu?.foto_produk || null,
      kode_qr: scan.qr_code?.kode_qr || null,
      sort_at: scan.waktu_scan,
    };
  });
};

const mapOrderHistory = (orders) => {
  return orders.map((order) => {
    const firstItem = order.order_items?.[0];
    const menu = firstItem?.menu;

    return {
      id: order.id,
      nama: menu?.nama_menu || (order.is_custom_bowl ? 'Custom Bowl' : order.kode_order),
      tanggal: formatDate(order.created_at),
      waktu: formatTime(order.created_at),
      kalori: null,
      status: order.status_order,
      foto: menu?.foto_produk || null,
      kode_qr: null,
      sort_at: order.created_at,
    };
  });
};

const getNextReward = async (points) => {
  const reward = await prisma.reward.findFirst({
    where: {
      aktif: true,
      stok: { gt: 0 },
      poin_diperlukan: { gt: points },
    },
    orderBy: { poin_diperlukan: 'asc' },
  });

  if (!reward) return null;

  return {
    nama: reward.nama_reward,
    poin: reward.poin_diperlukan,
    sisa_poin: reward.poin_diperlukan - points,
    progress: Math.min(100, Math.round((points / reward.poin_diperlukan) * 100)),
  };
};

exports.getSummary = async (req, res) => {
  try {
    const { customerId } = req.query;

    const customer = customerId
      ? await prisma.customer.findUnique({
        where: { id: customerId },
        include: {
          loyalty_points: { orderBy: { created_at: 'desc' } },
          wadah_returns: { orderBy: { tanggal: 'desc' } },
          orders: {
            orderBy: { created_at: 'desc' },
            take: 5,
            include: {
              order_items: {
                include: { menu: true },
              },
            },
          },
        },
      })
      : null;

    const scanLogs = await prisma.scanLog.findMany({
      orderBy: { waktu_scan: 'desc' },
      take: 5,
      include: {
        qr_code: {
          include: {
            menu: {
              include: {
                komposisi: {
                  include: { bahan: true },
                },
              },
            },
          },
        },
      },
    });

    const totalScan = await prisma.scanLog.count();
    const firstScan = await prisma.scanLog.findFirst({ orderBy: { waktu_scan: 'asc' } });
    const lastScan = scanLogs[0];

    const earnedPoints = customer
      ? customer.loyalty_points
        .filter((item) => item.jenis === 'EARN')
        .reduce((total, item) => total + item.poin, 0)
      : totalScan * POINTS_PER_SCAN;
    const redeemedPoints = customer
      ? customer.loyalty_points
        .filter((item) => item.jenis === 'REDEEM')
        .reduce((total, item) => total + item.poin, 0)
      : 0;
    const points = Math.max(0, earnedPoints - redeemedPoints);

    const wadahTotal = customer
      ? customer.wadah_returns.reduce((total, item) => total + item.jumlah_wadah, 0)
      : 0;
    const wadahPoints = customer
      ? customer.wadah_returns.reduce((total, item) => total + item.poin_didapat, 0)
      : 0;
    const lastWadah = customer?.wadah_returns?.[0];

    const level = getLevel(points);
    const nextReward = await getNextReward(points);
    const progressReward = nextReward?.progress || 0;
    const history = [
      ...mapOrderHistory(customer?.orders || []),
      ...mapScanHistory(scanLogs),
    ]
      .sort((a, b) => new Date(b.sort_at) - new Date(a.sort_at))
      .slice(0, 5)
      .map(({ sort_at, ...item }) => item);

    res.json({
      success: true,
      data: {
        mode: customer ? 'customer' : 'guest',
        pelanggan: {
          nama: customer?.nama || 'Pengunjung Salad Kita',
          status: customer ? 'Member Aktif' : 'Mode Tamu',
          tanggal_bergabung: customer ? formatDate(customer.created_at) : (firstScan ? formatDate(firstScan.waktu_scan) : '-'),
        },
        ringkasan: {
          poin: points,
          setara_rp: points * RUPIAH_PER_POINT,
          berlaku_hingga: '-',
          level: level.name,
          info_level: level.label,
          progress_teks: level.next === level.current
            ? `${points} poin terkumpul`
            : `${points} / ${level.next} poin ke level berikutnya`,
          progress_level: buildProgress(points, level),
          wadah_dikembalikan: wadahTotal,
          pesan_wadah: wadahTotal > 0 ? 'Terima kasih sudah berkontribusi' : 'Belum ada pengembalian wadah',
          terakhir_wadah: lastWadah ? formatDate(lastWadah.tanggal) : '-',
          progress_reward: progressReward,
          pesan_reward: nextReward
            ? `Kumpulkan ${nextReward.sisa_poin} poin lagi untuk ${nextReward.nama}`
            : 'Belum ada reward aktif berikutnya',
        },
        riwayat: history,
        pengembalian: {
          total: wadahTotal,
          poin_didapat: wadahPoints || (wadahTotal * POINTS_PER_CONTAINER),
          menunggu: 0,
          dampak: {
            plastik: Number((wadahTotal * 0.06).toFixed(2)),
            emisi: Number((wadahTotal * 0.26).toFixed(2)),
            hari: wadahTotal,
          },
        },
        statistik: {
          total_scan: totalScan,
          terakhir_scan: lastScan ? formatDate(lastScan.waktu_scan) : '-',
        },
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.getRewards = async (req, res) => {
  try {
    const rewards = await prisma.reward.findMany({
      where: { aktif: true },
      orderBy: [
        { poin_diperlukan: 'asc' },
        { created_at: 'desc' },
      ],
    });

    res.json({
      success: true,
      data: rewards.map((reward) => ({
        id: reward.id,
        nama: reward.nama_reward,
        deskripsi: reward.deskripsi || 'Reward Salad Kita',
        poin: reward.poin_diperlukan,
        stok: reward.stok,
        foto: reward.foto_reward || null,
      })),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
