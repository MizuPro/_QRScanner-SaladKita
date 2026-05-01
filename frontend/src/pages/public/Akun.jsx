import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Gift, History, Leaf, Loader2, QrCode, Recycle, Settings, Star, User } from 'lucide-react';
import { loyaltyService } from '../../services/loyaltyService';

const formatNumber = (value) => Number(value || 0).toLocaleString('id-ID');

const Akun = () => {
  const [summary, setSummary] = useState(null);
  const [rewards, setRewards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAccount = async () => {
      try {
        setLoading(true);
        const [summaryRes, rewardsRes] = await Promise.all([
          loyaltyService.getSummary(),
          loyaltyService.getRewards(),
        ]);
        if (summaryRes.success) setSummary(summaryRes.data);
        if (rewardsRes.success) setRewards(rewardsRes.data || []);
      } catch (err) {
        console.error(err);
        setError('Data akun belum dapat dimuat. Coba buka kembali beberapa saat lagi.');
      } finally {
        setLoading(false);
      }
    };

    fetchAccount();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 pt-24 pb-24">
        <div className="flex flex-col items-center justify-center gap-3 px-6 text-gray-500">
          <Loader2 className="h-8 w-8 animate-spin text-green-600" />
          <p className="text-sm font-medium">Memuat akun pelanggan...</p>
        </div>
      </main>
    );
  }

  const pelanggan = summary?.pelanggan || {};
  const ringkasan = summary?.ringkasan || {};
  const pengembalian = summary?.pengembalian || {};

  return (
    <main className="min-h-screen bg-gray-50 pt-8 pb-28 lg:pt-12 lg:pb-20">
      <section className="max-w-6xl mx-auto px-5 lg:px-6">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-green-700">Akun Pelanggan</p>
          <h1 className="mt-2 text-3xl font-black text-gray-950 lg:text-4xl">Profil dan Aktivitas Salad Kita</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600">
            Pantau poin loyalty, riwayat scan, voucher, dan kontribusi pengembalian wadah dalam satu tempat.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
          <aside className="rounded-[28px] border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-700">
                <User size={32} />
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">Halo,</p>
                <h2 className="text-xl font-black text-gray-950">{pelanggan.nama || 'Pelanggan Salad Kita'}</h2>
                <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                  <Star size={13} className="fill-green-600" />
                  {pelanggan.status || 'Member Aktif'}
                </span>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-gray-50 p-4">
              <p className="text-xs font-medium text-gray-500">Bergabung sejak</p>
              <p className="mt-1 text-sm font-bold text-gray-800">{pelanggan.tanggal_bergabung || '-'}</p>
            </div>

            <div className="mt-6 grid gap-2">
              {[
                [Leaf, 'Ringkasan Loyalty', '/loyalty'],
                [QrCode, 'Riwayat Scan', '/loyalty'],
                [Gift, 'Voucher Saya', '/loyalty'],
                [Recycle, 'Pengembalian Wadah', '/loyalty'],
                [Settings, 'Pengaturan Akun', '#'],
              ].map(([Icon, label, href]) => (
                <Link key={label} to={href} className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-bold text-gray-600 transition hover:bg-green-50 hover:text-green-700">
                  <span className="flex items-center gap-3">
                    <Icon size={18} />
                    {label}
                  </span>
                  <ArrowRight size={16} />
                </Link>
              ))}
            </div>
          </aside>

          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <Star className="mb-4 h-8 w-8 text-green-600" />
                <p className="text-xs font-bold uppercase tracking-wide text-gray-500">Poin Saya</p>
                <p className="mt-2 text-3xl font-black text-gray-950">{formatNumber(ringkasan.poin)}</p>
                <p className="mt-1 text-xs font-medium text-green-700">Setara Rp {formatNumber(ringkasan.setara_rp)}</p>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <Gift className="mb-4 h-8 w-8 text-green-600" />
                <p className="text-xs font-bold uppercase tracking-wide text-gray-500">Level</p>
                <p className="mt-2 text-xl font-black text-gray-950">{ringkasan.level || '-'}</p>
                <div className="mt-4 h-2 rounded-full bg-gray-100">
                  <div className="h-full rounded-full bg-green-600" style={{ width: `${ringkasan.progress_level || 0}%` }} />
                </div>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <Recycle className="mb-4 h-8 w-8 text-green-600" />
                <p className="text-xs font-bold uppercase tracking-wide text-gray-500">Wadah Kembali</p>
                <p className="mt-2 text-3xl font-black text-gray-950">{formatNumber(pengembalian.total || ringkasan.wadah_dikembalikan)}</p>
                <p className="mt-1 text-xs font-medium text-green-700">+{formatNumber(pengembalian.poin_didapat)} poin</p>
              </div>
            </div>

            <div className="rounded-[28px] border border-gray-100 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-black text-gray-950">Shortcut Aktivitas</h2>
                  <p className="mt-1 text-sm text-gray-500">Lanjutkan aktivitas utama pelanggan dari halaman akun.</p>
                </div>
                <Link to="/loyalty" className="hidden rounded-xl bg-green-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-green-700 sm:inline-flex">
                  Buka Loyalty
                </Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  [QrCode, 'Scan QR Nutrisi', 'Lihat data nutrisi produk dari label kemasan.', '/scan'],
                  [History, 'Riwayat Aktivitas', 'Cek pesanan, scan, dan poin yang masuk.', '/loyalty'],
                  [Gift, 'Reward Tersedia', `${rewards.length || 0} reward bisa ditukar.`, '/loyalty'],
                ].map(([Icon, title, text, href]) => (
                  <Link key={title} to={href} className="rounded-2xl border border-gray-100 bg-gray-50 p-4 transition hover:border-green-200 hover:bg-green-50">
                    <Icon className="mb-4 h-8 w-8 text-green-600" />
                    <h3 className="font-black text-gray-950">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{text}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Akun;

