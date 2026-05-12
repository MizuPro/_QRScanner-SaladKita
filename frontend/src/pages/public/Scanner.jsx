import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Camera,
  CameraOff,
  Check,
  CheckCircle2,
  Flame,
  HeartPulse,
  Leaf,
  Lightbulb,
  MoreVertical,
  PieChart,
  QrCode,
  ShieldCheck,
  Sparkles,
  Upload,
  Zap,
} from 'lucide-react';
import { Html5Qrcode } from 'html5-qrcode';

const bowlImage = 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop';

const recentScans = [
  ['Green Protein Bowl', '420 kkal', 'Tinggi Protein', 'Hari ini, 10:24'],
  ['Spicy Tuna-Mes Bowl', '450 kkal', 'Omega-3', 'Hari ini, 09:58'],
  ['Quinoa Power Bowl', '380 kkal', 'High Fiber', 'Kemarin, 18:42'],
  ['Teriyaki Chicken Bowl', '470 kkal', 'Seimbang', 'Kemarin, 13:15'],
  ['Mediterranean Bowl', '410 kkal', 'Tinggi Serat', '24 Mei 2024, 11:07'],
];

const whyItems = [
  { icon: Flame, title: 'Kalori Terukur', desc: 'Lihat jumlah kalori yang akurat sesuai porsi asli.', color: 'text-green-600 bg-green-50' },
  { icon: PieChart, title: 'Makro Seimbang', desc: 'Protein, karbohidrat, dan lemak terukur jelas.', color: 'text-orange-500 bg-orange-50' },
  { icon: Leaf, title: 'Bahan Transparan', desc: 'Ketahui setiap bahan yang kami gunakan.', color: 'text-green-600 bg-green-50' },
  { icon: HeartPulse, title: 'Cocok untuk Gaya Hidupmu', desc: 'Mendukung diet, defisit kalori, fitness, dan hidup sehat.', color: 'text-purple-500 bg-purple-50' },
  { icon: ShieldCheck, title: 'Tanpa Tebak-Tebakan', desc: 'Data nutrisi berdasarkan resep dan tim ahli gizi.', color: 'text-blue-500 bg-blue-50' },
];

const Scanner = () => {
  const navigate = useNavigate();
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState('');
  const html5QrCode = useRef(null);

  const stopScanner = async () => {
    try {
      if (html5QrCode.current?.isScanning) {
        await html5QrCode.current.stop();
      }
      html5QrCode.current?.clear?.();
    } catch (err) {
      console.error(err);
      setError('Gagal menonaktifkan kamera. Coba muat ulang halaman.');
    } finally {
      setScanning(false);
    }
  };

  useEffect(() => {
    // Add CSS to ensure video fits perfectly inside the container
    const style = document.createElement('style');
    style.innerHTML = `
      #reader video {
        object-fit: cover !important;
        width: 100% !important;
        height: 100% !important;
        display: block !important;
      }
      #reader {
        position: absolute !important;
        inset: 0 !important;
        width: 100% !important;
        height: 100% !important;
        overflow: hidden;
        border-radius: 0.5rem;
      }
      #reader > div,
      #reader__scan_region,
      #reader__scan_region > video {
        width: 100% !important;
        height: 100% !important;
      }
      #reader__scan_region {
        display: flex !important;
        align-items: stretch !important;
        justify-content: stretch !important;
      }
      #reader__dashboard_section,
      #reader__status_span {
        display: none !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
      if (html5QrCode.current?.isScanning) {
        html5QrCode.current.stop().catch(console.error);
      }
    };
  }, []);

  const handleScanSuccess = async (text) => {
    if (html5QrCode.current?.isScanning) {
      await html5QrCode.current.stop();
      html5QrCode.current.clear();
    }
    setScanning(false);

    let kodeQr = text;
    if (text.includes('?qr=')) {
      const url = new URL(text);
      kodeQr = url.searchParams.get('qr');
    }
    navigate(`/product/${kodeQr || 'DEMO-QUINOA-001'}`);
  };

  const startScanner = async () => {
    try {
      setError('');
      if (html5QrCode.current?.isScanning) {
        return;
      }
      setScanning(true);
      html5QrCode.current?.clear?.();
      html5QrCode.current = new Html5Qrcode('reader');
      const boxSize = window.innerWidth < 640 ? 200 : 250;
      await html5QrCode.current.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: boxSize, height: boxSize }, aspectRatio: window.innerWidth < 640 ? 1 : 1.333 },
        handleScanSuccess,
        () => {},
      );
    } catch (err) {
      console.error(err);
      setScanning(false);
      setError('Kamera tidak dapat diakses. Pastikan izin kamera sudah diberikan.');
    }
  };

  const handleFileUpload = async (file) => {
    try {
      setError('');
      if (html5QrCode.current?.isScanning) {
        await stopScanner();
      }
      const qrFile = new Html5Qrcode('reader');
      const decodedText = await qrFile.scanFile(file, true);
      handleScanSuccess(decodedText);
    } catch (err) {
      console.error(err);
      setError('Gagal membaca QR dari gambar. Pastikan gambar jelas dan berisi QR yang valid.');
    }
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-gray-950">
      <section className="relative mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 lg:pb-12 lg:pt-10">
        <div className="pointer-events-none absolute -left-20 top-20 hidden h-52 w-52 rounded-full bg-green-100/40 blur-3xl lg:block" />
        <div className="pointer-events-none absolute -right-16 top-28 hidden h-48 w-48 rounded-full bg-lime-100/60 blur-3xl lg:block" />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-12">
          <div className="flex flex-col">
            <h1 className="text-[38px] font-black leading-[1.03] tracking-normal sm:text-5xl lg:text-[54px]">
              Scan QR <span className="text-green-600">Nutrisi</span>
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-gray-600 lg:text-base">
              Scan QR code pada kemasan Salad Kita untuk melihat informasi nutrisi lengkap dan transparan dari setiap menu yang kamu makan.
            </p>

            <div className="mt-8 overflow-hidden rounded-xl border border-gray-200 bg-gray-950 shadow-sm">
              <div className="relative aspect-[1.25] sm:aspect-[4/3] min-h-[260px] sm:min-h-[300px]">
                <img src={bowlImage} alt="Salad bowl scanner background" className={`h-full w-full object-cover transition-opacity ${scanning ? 'opacity-0' : 'opacity-55'}`} />
                <div id="reader" className="absolute inset-0 z-10 h-full w-full overflow-hidden" />

                <div className="absolute left-3 top-3 sm:left-4 sm:top-4 z-20 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 sm:px-3 sm:py-2 text-[11px] font-bold text-white backdrop-blur-md sm:text-sm shadow-md border border-white/10">
                  <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
                  {scanning ? 'Memindai...' : 'Siap memindai'}
                </div>

                <button className="absolute right-3 top-3 sm:right-4 sm:top-4 z-20 rounded-xl border border-white/20 bg-black/40 p-2 sm:p-2.5 text-white backdrop-blur-md shadow-md transition hover:bg-black/60">
                  <Zap size={18} className="sm:h-5 sm:w-5" />
                </button>

                {!scanning && (
                  <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                    <div className="relative flex h-48 w-48 sm:h-60 sm:w-60 items-center justify-center">
                      <span className="absolute left-0 top-0 h-8 w-8 sm:h-10 sm:w-10 rounded-tl-xl border-l-4 border-t-4 border-green-500 shadow-[inset_2px_2px_4px_rgba(0,0,0,0.1)]" />
                      <span className="absolute right-0 top-0 h-8 w-8 sm:h-10 sm:w-10 rounded-tr-xl border-r-4 border-t-4 border-green-500 shadow-[inset_-2px_2px_4px_rgba(0,0,0,0.1)]" />
                      <span className="absolute bottom-0 left-0 h-8 w-8 sm:h-10 sm:w-10 rounded-bl-xl border-b-4 border-l-4 border-green-500 shadow-[inset_2px_-2px_4px_rgba(0,0,0,0.1)]" />
                      <span className="absolute bottom-0 right-0 h-8 w-8 sm:h-10 sm:w-10 rounded-br-xl border-b-4 border-r-4 border-green-500 shadow-[inset_-2px_-2px_4px_rgba(0,0,0,0.1)]" />
                      <div className="w-32 sm:w-40 rotate-[-2deg] rounded-lg bg-white/95 p-3 sm:p-4 text-center shadow-2xl backdrop-blur-sm pointer-events-auto">
                        <p className="text-[10px] font-bold leading-tight text-gray-800 sm:text-xs">Scan untuk lihat info nutrisi lengkap</p>
                        <QrCode className="mx-auto my-2 h-16 w-16 text-gray-900 sm:my-3 sm:h-20 sm:w-20" />
                        <div className="flex items-center justify-center gap-1 sm:gap-1.5 text-green-700">
                          <Leaf size={14} className="fill-green-600 sm:h-[18px] sm:w-[18px]" />
                          <span className="text-[13px] font-black sm:text-lg">Salad Kita</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="absolute bottom-5 left-1/2 z-20 w-[90%] sm:w-[80%] -translate-x-1/2 rounded-full border border-white/10 bg-black/60 px-4 py-2.5 text-center text-[10px] font-medium text-white backdrop-blur-md sm:text-[13px] shadow-lg tracking-wide">
                  Arahkan kamera ke QR code pada kemasan Salad Kita
                </div>
              </div>
            </div>

            {error && <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm font-medium text-red-700 shadow-sm">{error}</div>}

            <div className="mt-5 grid grid-cols-3 gap-3 sm:gap-4">
              <button
                onClick={scanning ? stopScanner : startScanner}
                className={`flex min-w-0 flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2.5 rounded-xl p-3 sm:px-5 sm:py-4 text-center text-[11px] sm:text-sm font-black leading-tight text-white shadow-md transition hover:shadow-lg active:scale-95 ${
                  scanning ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
                }`}
              >
                {scanning ? <CameraOff size={20} className="shrink-0 sm:h-5 sm:w-5" /> : <Camera size={20} className="shrink-0 sm:h-5 sm:w-5" />}
                <span>{scanning ? 'Nonaktifkan' : 'Aktifkan'}<br className="sm:hidden" /> Kamera</span>
              </button>
              <input
                id="qr-input-file"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
              />
              <button onClick={() => document.getElementById('qr-input-file').click()} className="flex min-w-0 flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2.5 rounded-xl border border-gray-200 bg-white p-3 sm:px-5 sm:py-4 text-center text-[11px] sm:text-sm font-black leading-tight text-green-700 shadow-sm transition hover:border-green-600 hover:bg-green-50 active:scale-95">
                <Upload size={20} className="shrink-0 sm:h-5 sm:w-5" />
                <span>Upload<br className="sm:hidden" /> QR</span>
              </button>
              <button onClick={() => navigate('/product/DEMO-QUINOA-001')} className="flex min-w-0 flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2.5 rounded-xl border border-gray-200 bg-white p-3 sm:px-5 sm:py-4 text-center text-[11px] sm:text-sm font-black leading-tight text-green-700 shadow-sm transition hover:border-green-600 hover:bg-green-50 active:scale-95">
                <Sparkles size={20} className="shrink-0 sm:h-5 sm:w-5" />
                <span>Coba<br className="sm:hidden" /> Demo</span>
              </button>
            </div>
          </div>

          <aside className="grid gap-4 lg:grid-cols-2 lg:pt-4">
            <div className="lg:col-span-2 hidden items-center justify-between overflow-hidden rounded-xl border border-gray-200 bg-white p-5 shadow-sm lg:flex">
              <div className="flex items-center gap-5">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-700">
                  <ShieldCheck size={32} className="fill-green-100" />
                </div>
                <div>
                  <h2 className="text-[19px] font-black text-green-700">100% Transparan</h2>
                  <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-gray-600">Informasi nutrisi resmi dari setiap bahan pilihan. Kami tidak menyembunyikan apa pun dari kamu.</p>
                </div>
              </div>
              <img src={bowlImage} alt="Salad transparan" className="h-28 w-48 rounded-xl object-cover shadow-sm" />
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm flex flex-col">
              <h3 className="mb-4 flex items-center gap-3 text-[17px] font-black">
                <span className="rounded-full bg-green-50 p-2 text-green-700"><QrCode size={20} /></span>
                Cara Scan
              </h3>
              <div className="space-y-4 flex-1">
                {['Buka kamera perangkat kamu.', 'Arahkan kamera ke QR code pada kemasan Salad Kita.', 'Tunggu beberapa detik hingga informasi nutrisi muncul otomatis.'].map((item, index) => (
                  <div key={item} className="flex gap-3.5 text-[14px] leading-relaxed text-gray-700">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-600 text-[13px] font-black text-white">{index + 1}</span>
                    <span className="pt-0.5">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <h3 className="mb-4 flex items-center gap-3 text-[17px] font-black">
                  <span className="rounded-full bg-green-50 p-2 text-green-700"><Lightbulb size={20} /></span>
                  Tips Pencahayaan
                </h3>
                <div className="space-y-3.5">
                  {['Gunakan pencahayaan yang cukup dan merata.', 'Hindari pantulan cahaya pada permukaan kemasan.', 'Pastikan QR code tidak buram.'].map((item) => (
                    <div key={item} className="flex gap-3 text-[14px] leading-relaxed text-gray-700">
                      <Check size={20} className="mt-0.5 shrink-0 text-green-600" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-green-200 bg-green-50 p-5 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-600 text-white shadow-sm">
                    <Check size={26} />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-black text-green-800">Kode berhasil terbaca</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-gray-600">Informasi nutrisi akan ditampilkan secara otomatis.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm lg:col-span-2">
              <h3 className="mb-5 text-[19px] font-black">Kenapa Scan QR Nutrisi?</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {whyItems.slice(0, 3).map((item) => (
                  <div key={item.title} className="flex flex-col rounded-lg border border-gray-100 bg-gray-50/50 p-4 text-left shadow-sm">
                    <div className={`mb-3 flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${item.color}`}>
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-[15px] font-black text-gray-900">{item.title}</h4>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {whyItems.slice(3).map((item) => (
                  <div key={item.title} className="flex flex-col rounded-lg border border-gray-100 bg-gray-50/50 p-4 text-left shadow-sm">
                    <div className={`mb-3 flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${item.color}`}>
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-[15px] font-black text-gray-900">{item.title}</h4>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <section className="mt-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm lg:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-black">Riwayat Scan Terbaru</h2>
              <p className="mt-1 text-sm text-gray-600">Lihat hasil scan nutrisi yang pernah kamu lakukan.</p>
            </div>
            <button className="hidden items-center gap-2 text-sm font-black text-green-700 sm:flex">Lihat Semua <CheckCircle2 size={16} /></button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-1">
            {recentScans.map((item, index) => (
              <button key={item[0]} onClick={() => navigate('/product/DEMO-QUINOA-001')} className="flex min-w-[250px] items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 text-left transition hover:border-green-300">
                <img src={`${bowlImage}&sig=${index}`} alt={item[0]} className="h-20 w-20 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="truncate text-sm font-black">{item[0]}</h3>
                    <MoreVertical size={16} className="shrink-0 text-gray-400" />
                  </div>
                  <p className="mt-1 text-xs text-gray-600">{item[1]} <span className="mx-1">-</span> {item[2]}</p>
                  <p className="mt-3 text-xs text-gray-500">{item[3]}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
};

export default Scanner;
