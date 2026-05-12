import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ChevronRight,
  Clock,
  Gift,
  History,
  Leaf,
  Loader2,
  PackageCheck,
  QrCode,
  RefreshCw,
  Star,
  Ticket,
  User,
} from 'lucide-react';
import { loyaltyService } from '../../services/loyaltyService';

const numberFormat = new Intl.NumberFormat('id-ID');

const emptySummary = {
  mode: 'guest',
  pelanggan: {
    nama: 'Pengunjung Salad Kita',
    status: 'Mode Tamu',
    tanggal_bergabung: '-',
  },
  ringkasan: {
    poin: 0,
    setara_rp: 0,
    berlaku_hingga: '-',
    level: 'Teman Salad',
    info_level: 'Level 1',
    progress_teks: '0 / 750 poin ke level berikutnya',
    progress_level: 0,
    wadah_dikembalikan: 0,
    pesan_wadah: 'Belum ada pengembalian wadah',
    terakhir_wadah: '-',
    progress_reward: 0,
    pesan_reward: 'Belum ada reward aktif berikutnya',
  },
  riwayat: [],
  pengembalian: {
    total: 0,
    poin_didapat: 0,
    menunggu: 0,
    dampak: {
      plastik: 0,
      emisi: 0,
      hari: 0,
    },
  },
  statistik: {
    total_scan: 0,
    terakhir_scan: '-',
  },
};

const getAssetUrl = (path) => {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;

  const apiBase = import.meta.env.VITE_API_URL || '';
  const origin = apiBase.replace(/\/api\/?$/, '');
  return `${origin}${path}`;
};

const normalizeStatus = (status) => {
  const label = String(status || '').replaceAll('_', ' ').toLowerCase();
  return label ? label.replace(/\b\w/g, (char) => char.toUpperCase()) : 'Aktif';
};

function MetricCard({ title, icon: Icon, value, suffix, helper, footer, progress }) {
  return (
    <div className="flex min-h-[168px] flex-col justify-between rounded-2xl border border-gray-100 bg-white p-4 shadow-sm lg:min-h-[210px] lg:rounded-3xl lg:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="text-[12px] font-black text-gray-900 lg:text-sm">{title}</div>
        <Icon className="h-5 w-5 shrink-0 text-green-600 lg:h-6 lg:w-6" />
      </div>

      <div>
        <div className="flex items-baseline gap-2">
          <div className="text-2xl font-black leading-none text-green-700 lg:text-[40px]">{value}</div>
          {suffix && <div className="text-[11px] font-semibold text-gray-500 lg:text-sm">{suffix}</div>}
        </div>
        {helper && <div className="mt-2 text-[11px] font-semibold leading-snug text-green-700 lg:text-sm">{helper}</div>}
      </div>

      <div className="border-t border-gray-100 pt-3">
        {typeof progress === 'number' && (
          <div className="mb-2 h-2 overflow-hidden rounded-full bg-gray-100">
            <div className="h-full rounded-full bg-green-600" style={{ width: `${Math.max(0, Math.min(100, progress))}%` }} />
          </div>
        )}
        <div className="text-[10px] font-medium leading-snug text-gray-500 lg:text-xs">{footer}</div>
      </div>
    </div>
  );
}

function ImageFallback({ src, alt }) {
  if (src) {
    return <img src={getAssetUrl(src)} alt={alt} className="h-12 w-12 shrink-0 rounded-xl border border-gray-100 object-cover lg:rounded-2xl" />;
  }

  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-green-100 bg-green-50 text-green-700 lg:rounded-2xl">
      <Leaf className="h-5 w-5" />
    </div>
  );
}

export default function Loyalty() {
  const [summary, setSummary] = useState(emptySummary);
  const [rewards, setRewards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError('');

        const customerId = localStorage.getItem('saladkita_customer_id');
        const [summaryRes, rewardsRes] = await Promise.all([
          loyaltyService.getSummary(customerId),
          loyaltyService.getRewards(),
        ]);

        if (ignore) return;

        setSummary(summaryRes.success ? { ...emptySummary, ...summaryRes.data } : emptySummary);
        setRewards(rewardsRes.success ? rewardsRes.data || [] : []);
      } catch (err) {
        console.error(err);
        if (!ignore) {
          setError('Data loyalty belum dapat dimuat. Pastikan backend berjalan.');
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchData();

    return () => {
      ignore = true;
    };
  }, []);

  const ringkasan = summary.ringkasan || emptySummary.ringkasan;
  const pengembalian = summary.pengembalian || emptySummary.pengembalian;
  const dampak = pengembalian.dampak || emptySummary.pengembalian.dampak;
  const riwayat = summary.riwayat || [];
  const profileLabel = summary.mode === 'customer' ? 'Akun pelanggan' : 'Tanpa login';

  const stats = useMemo(() => ([
    {
      title: 'Poin Loyalty',
      icon: Star,
      value: numberFormat.format(ringkasan.poin || 0),
      suffix: 'poin',
      helper: `Setara Rp ${numberFormat.format(ringkasan.setara_rp || 0)}`,
      footer: ringkasan.berlaku_hingga === '-' ? 'Poin dihitung dari aktivitas yang tercatat.' : `Berlaku hingga ${ringkasan.berlaku_hingga}`,
    },
    {
      title: 'Level',
      icon: User,
      value: ringkasan.level,
      helper: ringkasan.info_level,
      footer: ringkasan.progress_teks,
      progress: ringkasan.progress_level || 0,
    },
    {
      title: 'Wadah Dikembalikan',
      icon: RefreshCw,
      value: numberFormat.format(ringkasan.wadah_dikembalikan || 0),
      suffix: 'buah',
      helper: ringkasan.pesan_wadah,
      footer: `Terakhir: ${ringkasan.terakhir_wadah}`,
    },
    {
      title: 'Progress Reward',
      icon: Gift,
      value: `${numberFormat.format(ringkasan.progress_reward || 0)}%`,
      helper: ringkasan.pesan_reward,
      footer: `${numberFormat.format(summary.statistik?.total_scan || 0)} scan tercatat`,
      progress: ringkasan.progress_reward || 0,
    },
  ]), [ringkasan, summary.statistik?.total_scan]);

  return (
    <main className="min-h-screen bg-white pb-32 pt-20 text-gray-950 lg:pb-12">
      <div className="mx-auto mt-4 max-w-7xl px-4 sm:px-6 lg:mt-6">
        <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:items-start">
          <aside className="rounded-3xl border border-gray-100 bg-gray-50/70 p-5 lg:sticky lg:top-24 lg:p-7">
            <div className="flex items-center gap-4 lg:flex-col lg:text-center">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-white bg-green-50 text-green-700 shadow-sm lg:h-24 lg:w-24 lg:p-5">
                <Leaf className="h-8 w-8 lg:h-full lg:w-full" />
              </div>
              <div className="min-w-0">
                <div className="mb-1 text-xs font-semibold text-gray-500">{profileLabel}</div>
                <h1 className="truncate text-2xl font-black text-gray-900 lg:text-3xl">{summary.pelanggan?.nama || emptySummary.pelanggan.nama}</h1>
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                  <Star className="h-3.5 w-3.5 fill-green-600 text-green-600" />
                  {summary.pelanggan?.status || emptySummary.pelanggan.status}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-gray-500">
                  Aktivitas sejak<br />
                  <span className="font-semibold text-gray-700">{summary.pelanggan?.tanggal_bergabung || '-'}</span>
                </p>
              </div>
            </div>

            <div className="mt-6 hidden space-y-1 border-t border-gray-200 pt-5 lg:block">
              {[
                [Star, 'Ringkasan Loyalty'],
                [History, 'Riwayat Scan & Pesanan'],
                [PackageCheck, 'Pengembalian Wadah'],
                [Ticket, 'Reward Tersedia'],
              ].map(([Icon, label], index) => (
                <div key={label} className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-bold ${index === 0 ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500'}`}>
                  <span className="flex items-center gap-3">
                    <Icon className="h-5 w-5" />
                    {label}
                  </span>
                  {index === 0 && <ChevronRight className="h-4 w-4" />}
                </div>
              ))}
            </div>
          </aside>

          <section className="flex min-w-0 flex-col gap-6 lg:gap-8">
            <div>
              <h2 className="text-[34px] font-black leading-tight text-gray-900 lg:text-[42px]">
                Loyalty & <span className="text-green-600">Riwayat Aktivitas</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600 lg:text-base">
                Data diambil dari aktivitas scan, transaksi pelanggan, pengembalian wadah, dan reward yang tersimpan di database.
              </p>
            </div>

            {error && (
              <div className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                <AlertCircle className="h-5 w-5 shrink-0" />
                {error}
              </div>
            )}

            {loading ? (
              <div className="flex min-h-[360px] items-center justify-center rounded-3xl border border-gray-100 bg-gray-50">
                <Loader2 className="h-8 w-8 animate-spin text-green-600" />
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3 lg:gap-6">
                  {stats.map((item) => (
                    <MetricCard key={item.title} {...item} />
                  ))}
                </div>

                <section>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h3 className="text-lg font-black text-gray-900 lg:text-xl">Reward yang Tersedia</h3>
                    <span className="text-xs font-bold text-gray-500">{numberFormat.format(rewards.length)} reward</span>
                  </div>

                  {rewards.length > 0 ? (
                    <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-4 lg:mx-0 lg:gap-4 lg:px-0">
                      {rewards.map((reward) => (
                        <article key={reward.id} className="flex w-[250px] shrink-0 snap-start flex-col rounded-2xl border border-gray-100 bg-white p-4 shadow-sm lg:w-[290px] lg:rounded-3xl lg:p-5">
                          <div className="mb-4 flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              <h4 className="line-clamp-2 text-[15px] font-black leading-snug text-gray-900">{reward.nama}</h4>
                              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-gray-500">{reward.deskripsi}</p>
                            </div>
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-green-700">
                              <Gift className="h-6 w-6" />
                            </div>
                          </div>

                          <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-green-100 bg-green-50 px-3 py-1.5 text-xs font-black text-green-700">
                              <Star className="h-3.5 w-3.5" />
                              {numberFormat.format(reward.poin)} poin
                            </span>
                            <span className="text-xs font-bold text-gray-500">Stok {numberFormat.format(reward.stok)}</span>
                          </div>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-3xl border border-dashed border-gray-200 bg-gray-50 px-5 py-8 text-center">
                      <Gift className="mx-auto h-9 w-9 text-gray-300" />
                      <p className="mt-3 text-sm font-bold text-gray-700">Belum ada reward aktif.</p>
                      <p className="mt-1 text-xs text-gray-500">Reward akan muncul setelah ditambahkan dari data backend.</p>
                    </div>
                  )}
                </section>

                <div className="grid gap-6 xl:grid-cols-[1.35fr_0.9fr]">
                  <section>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <h3 className="text-lg font-black text-gray-900 lg:text-xl">Riwayat Scan & Pesanan</h3>
                      <Clock className="h-5 w-5 text-green-600" />
                    </div>

                    <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
                      {riwayat.length > 0 ? (
                        <div className="divide-y divide-gray-100">
                          {riwayat.map((item) => (
                            <div key={item.id} className="flex items-center gap-3 p-4 transition hover:bg-gray-50 lg:p-5">
                              <ImageFallback src={item.foto} alt={item.nama} />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-3">
                                  <div className="min-w-0">
                                    <h4 className="truncate text-sm font-black text-gray-900">{item.nama}</h4>
                                    <p className="mt-1 text-xs font-medium text-gray-500">
                                      {item.tanggal} - {item.waktu}
                                    </p>
                                  </div>
                                  <span className="shrink-0 rounded-full border border-green-100 bg-green-50 px-2.5 py-1 text-[10px] font-black text-green-700">
                                    {normalizeStatus(item.status)}
                                  </span>
                                </div>
                                <div className="mt-2 flex items-center justify-between gap-3">
                                  <span className="text-xs font-semibold text-gray-500">
                                    {item.kalori ? `${numberFormat.format(item.kalori)} kkal` : 'Pesanan pelanggan'}
                                  </span>
                                  {item.kode_qr && (
                                    <span className="hidden items-center gap-1 text-xs font-bold text-green-700 sm:inline-flex">
                                      <QrCode className="h-3.5 w-3.5" />
                                      {item.kode_qr}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="px-5 py-10 text-center">
                          <History className="mx-auto h-9 w-9 text-gray-300" />
                          <p className="mt-3 text-sm font-bold text-gray-700">Belum ada aktivitas scan atau pesanan.</p>
                          <p className="mt-1 text-xs text-gray-500">Riwayat akan muncul setelah QR produk dipindai.</p>
                        </div>
                      )}
                    </div>
                  </section>

                  <section>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <h3 className="text-lg font-black text-gray-900 lg:text-xl">Pengembalian Wadah</h3>
                      <PackageCheck className="h-5 w-5 text-green-600" />
                    </div>

                    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm lg:p-6">
                      <div className="rounded-2xl border border-green-100 bg-green-50 px-4 py-3 text-center text-sm font-bold text-green-800">
                        Kembalikan wadah untuk menambah poin dan mengurangi limbah.
                      </div>

                      <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                        <div className="rounded-2xl bg-gray-50 p-3">
                          <div className="text-xl font-black text-green-700">{numberFormat.format(pengembalian.total || 0)}</div>
                          <div className="mt-1 text-[10px] font-semibold leading-tight text-gray-500">Total wadah</div>
                        </div>
                        <div className="rounded-2xl bg-gray-50 p-3">
                          <div className="text-xl font-black text-green-700">{numberFormat.format(pengembalian.poin_didapat || 0)}</div>
                          <div className="mt-1 text-[10px] font-semibold leading-tight text-gray-500">Poin didapat</div>
                        </div>
                        <div className="rounded-2xl bg-gray-50 p-3">
                          <div className="text-xl font-black text-gray-900">{numberFormat.format(pengembalian.menunggu || 0)}</div>
                          <div className="mt-1 text-[10px] font-semibold leading-tight text-gray-500">Menunggu</div>
                        </div>
                      </div>

                      <div className="mt-6">
                        <h4 className="text-sm font-black text-gray-900">Dampak Positif</h4>
                        <div className="mt-3 space-y-3">
                          <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3">
                            <span className="text-xs font-semibold text-gray-500">Plastik diminimalkan</span>
                            <span className="text-sm font-black text-gray-900">{numberFormat.format(dampak.plastik || 0)} kg</span>
                          </div>
                          <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3">
                            <span className="text-xs font-semibold text-gray-500">Emisi berkurang</span>
                            <span className="text-sm font-black text-gray-900">{numberFormat.format(dampak.emisi || 0)} kg CO2e</span>
                          </div>
                          <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3">
                            <span className="text-xs font-semibold text-gray-500">Hari kontribusi</span>
                            <span className="text-sm font-black text-gray-900">{numberFormat.format(dampak.hari || 0)} hari</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              </>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
