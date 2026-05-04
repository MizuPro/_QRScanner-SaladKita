import { useEffect, useState } from 'react';
import {
  BarChart3,
  CheckCircle,
  ClipboardList,
  Loader2,
  MapPin,
  MessageSquare,
  Package,
  QrCode,
  Salad,
  Star,
} from 'lucide-react';
import useAuthStore from '../../store/useAuthStore';
import { dashboardService } from '../../services/dashboardService';

const numberFormat = new Intl.NumberFormat('id-ID');

const formatNumber = (value) => numberFormat.format(Number(value || 0));

const formatDate = (value) => {
  if (!value) return '-';
  return new Date(value).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const statusClasses = {
  PASSED: 'bg-green-50 text-green-700 border-green-200',
  FAILED: 'bg-red-50 text-red-700 border-red-200',
  PENDING: 'bg-orange-50 text-orange-700 border-orange-200',
};

const StatCard = ({ title, value, subtitle, icon: Icon, color = 'text-gray-900', bg = 'bg-gray-50' }) => (
  <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
    <div className="flex items-start justify-between gap-4">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wide text-gray-500">{title}</h3>
        <p className={`mt-3 text-3xl font-bold ${color}`}>{value}</p>
      </div>
      <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${bg}`}>
        <Icon className={`h-5 w-5 ${color}`} />
      </div>
    </div>
    {subtitle && <p className="mt-3 text-sm text-gray-500">{subtitle}</p>}
  </div>
);

const Dashboard = () => {
  const { user } = useAuthStore();
  const [summary, setSummary] = useState(null);
  const [recentBatches, setRecentBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await dashboardService.getSummary();
        if (res.success) {
          setSummary(res.data.totals);
          setRecentBatches(res.data.recent_batches || []);
        }
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || 'Gagal memuat ringkasan dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, []);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">
          Selamat Datang, {user?.nama}!
        </h1>
        <p className="mt-2 text-gray-600">
          Ringkasan operasional produksi, QR Code, feedback, dan lokasi Salad Kita.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-xl border border-gray-100 bg-white p-8 text-gray-500 shadow-sm">
          <Loader2 className="h-8 w-8 animate-spin text-green-600" />
          <p className="text-sm font-medium">Memuat ringkasan dashboard...</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Menu Aktif"
              value={formatNumber(summary?.menu_aktif)}
              subtitle={`${formatNumber(summary?.total_menu)} total menu terdaftar`}
              icon={Salad}
              color="text-green-700"
              bg="bg-green-50"
            />
            <StatCard
              title="Total Bahan Baku"
              value={formatNumber(summary?.total_bahan_baku)}
              subtitle="Data bahan dan nutrisi"
              icon={Package}
              color="text-gray-900"
              bg="bg-gray-100"
            />
            <StatCard
              title="QR Code Aktif"
              value={formatNumber(summary?.qr_aktif)}
              subtitle={`${formatNumber(summary?.qr_draft)} QR masih draft`}
              icon={QrCode}
              color="text-green-700"
              bg="bg-green-50"
            />
            <StatCard
              title="Scan Hari Ini"
              value={formatNumber(summary?.scan_hari_ini)}
              subtitle={`${formatNumber(summary?.total_scan)} total scan tercatat`}
              icon={BarChart3}
              color="text-blue-700"
              bg="bg-blue-50"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Batch Hari Ini"
              value={formatNumber(summary?.batch_hari_ini)}
              subtitle={`${formatNumber(summary?.batch_bulan_ini)} batch bulan ini`}
              icon={ClipboardList}
              color="text-orange-700"
              bg="bg-orange-50"
            />
            <StatCard
              title="Feedback Masuk"
              value={formatNumber(summary?.total_feedback)}
              subtitle="Total review pelanggan"
              icon={MessageSquare}
              color="text-purple-700"
              bg="bg-purple-50"
            />
            <StatCard
              title="Rata-rata Rating"
              value={summary?.rata_rating_feedback ? `${summary.rata_rating_feedback}/5` : '0/5'}
              subtitle="Dihitung dari seluruh aspek rating"
              icon={Star}
              color="text-yellow-700"
              bg="bg-yellow-50"
            />
            <StatCard
              title="Lokasi Aktif"
              value={formatNumber(summary?.lokasi_aktif)}
              subtitle="Food truck yang sedang aktif"
              icon={MapPin}
              color="text-green-700"
              bg="bg-green-50"
            />
          </div>

          <div className="rounded-xl border border-gray-100 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Batch Produksi Terbaru</h2>
                <p className="mt-1 text-sm text-gray-500">Pantau batch terakhir dan jumlah QR yang sudah dibuat.</p>
              </div>
              <CheckCircle className="hidden h-6 w-6 text-green-600 sm:block" />
            </div>

            {recentBatches.length === 0 ? (
              <div className="px-5 py-12 text-center text-sm text-gray-500">
                Belum ada batch produksi yang tercatat.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-[760px] w-full text-left text-sm">
                  <thead className="bg-gray-50 text-xs font-bold uppercase tracking-wide text-gray-500">
                    <tr>
                      <th className="px-5 py-3">Kode Batch</th>
                      <th className="px-5 py-3">Menu</th>
                      <th className="px-5 py-3">Jumlah</th>
                      <th className="px-5 py-3">QR Generated</th>
                      <th className="px-5 py-3">Status QC</th>
                      <th className="px-5 py-3">Tanggal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {recentBatches.map((batch) => (
                      <tr key={batch.id} className="hover:bg-gray-50/60">
                        <td className="px-5 py-4 font-mono text-xs font-semibold text-gray-900">{batch.kode_batch}</td>
                        <td className="px-5 py-4 font-semibold text-gray-900">{batch.menu}</td>
                        <td className="px-5 py-4 text-gray-600">{formatNumber(batch.jumlah_produk)} porsi</td>
                        <td className="px-5 py-4 text-gray-600">{formatNumber(batch.qr_generated)} QR</td>
                        <td className="px-5 py-4">
                          <span className={`rounded-full border px-3 py-1 text-xs font-bold ${statusClasses[batch.status_quality_control] || statusClasses.PENDING}`}>
                            {batch.status_quality_control}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-gray-600">{formatDate(batch.created_at)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
