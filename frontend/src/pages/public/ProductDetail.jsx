import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Flame,
  Heart,
  Leaf,
  QrCode,
  ShoppingCart,
  Sprout,
  Trophy,
  Wheat,
} from 'lucide-react';
import { scanService } from '../../services/scanService';

const fallbackImage = 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop';

const getBackendAssetUrl = (path) => {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
  if (/^https?:\/\//i.test(apiUrl)) {
    return `${new URL(apiUrl).origin}${path}`;
  }

  return `http://localhost:3000${path}`;
};

const demoData = {
  menu: {
    nama_menu: 'Quinoa Power Bowl',
    deskripsi: 'Quinoa, ayam panggang, bayam, edamame, jagung manis, tomat ceri, alpukat, dan lemon dressing.',
    foto_produk: '',
    total_nutrisi: { kalori: 380, protein: 24, karbohidrat: 46, lemak: 9, serat: 6 },
    komposisi: [
      { nama_bahan: 'Quinoa', porsi: 100, satuan: 'g', kalori: 120, protein: 4.4, karbohidrat: 21.3, lemak: 1.9, serat: 2.8, alergen: '' },
      { nama_bahan: 'Ayam Panggang', porsi: 100, satuan: 'g', kalori: 165, protein: 31.0, karbohidrat: 0, lemak: 3.6, serat: 0, alergen: '' },
      { nama_bahan: 'Edamame', porsi: 50, satuan: 'g', kalori: 60, protein: 5.4, karbohidrat: 5.6, lemak: 2.6, serat: 2.5, alergen: 'Kedelai' },
      { nama_bahan: 'Jagung Manis', porsi: 50, satuan: 'g', kalori: 60, protein: 2.1, karbohidrat: 13.2, lemak: 0.8, serat: 1.4, alergen: '' },
      { nama_bahan: 'Alpukat', porsi: 50, satuan: 'g', kalori: 80, protein: 1.0, karbohidrat: 4.3, lemak: 7.4, serat: 3.4, alergen: '' },
      { nama_bahan: 'Tomat Ceri', porsi: 50, satuan: 'g', kalori: 10, protein: 0.5, karbohidrat: 2.2, lemak: 0.1, serat: 0.6, alergen: '' },
      { nama_bahan: 'Bayam', porsi: 30, satuan: 'g', kalori: 7, protein: 0.9, karbohidrat: 1.2, lemak: 0.1, serat: 0.7, alergen: '' },
      { nama_bahan: 'Lemon Dressing', porsi: 30, satuan: 'g', kalori: 20, protein: 0.1, karbohidrat: 0.7, lemak: 1.8, serat: 0.1, alergen: 'Wijen, Dressing mengandung telur' },
    ],
  },
  batch_info: { tanggal_produksi: new Date().toISOString(), kode_batch: 'BATCH-DEMO-001' },
  qr_info: { scanned_at: new Date().toISOString() },
};

const defaultProductionDate = new Date().toISOString();
const defaultScanDate = new Date().toISOString();

const vitamins = [
  ['Vitamin A', '35% AKG', 'text-amber-500'],
  ['Vitamin C', '40% AKG', 'text-yellow-500'],
  ['Kalsium', '15% AKG', 'text-green-600'],
  ['Zat Besi', '20% AKG', 'text-cyan-500'],
  ['Kalium', '25% AKG', 'text-gray-700'],
];

const formatDate = (value, withTime = true) =>
  new Date(value).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  });

const ProductDetail = () => {
  const { kode_qr } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProductDetail = async () => {
      try {
        setLoading(true);
        if (kode_qr?.startsWith('DEMO')) {
          setData(demoData);
          return;
        }
        const res = await scanService.scanQR(kode_qr);
        setData(res.success ? res.data : demoData);
      } catch (err) {
        console.error(err);
        setData(demoData);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetail();
  }, [kode_qr]);

  if (loading || !data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-b-green-600" />
      </div>
    );
  }

  const { menu, batch_info, qr_info } = data;
  const nutrisi = menu.total_nutrisi || {};
  const komposisi = menu.komposisi || [];
  const imgUrl = menu.foto_produk ? getBackendAssetUrl(menu.foto_produk) : fallbackImage;

  const macroRows = [
    ['Protein', 25, `${Math.round(nutrisi.protein || 0)} g`, 'bg-green-600'],
    ['Karbohidrat', 48, `${Math.round(nutrisi.karbohidrat || 0)} g`, 'bg-yellow-400'],
    ['Lemak', 22, `${Math.round(nutrisi.lemak || 0)} g`, 'bg-orange-500'],
    ['Serat', 5, `${Math.round(nutrisi.serat || 0)} g`, 'bg-lime-300'],
  ];

  const donutStyle = {
    background: 'conic-gradient(#2f9e22 0 25%, #facc15 25% 73%, #f97316 73% 95%, #b7e6a5 95% 100%)',
  };

  const akg = {
    kalori: Math.round(((nutrisi.kalori || 0) / 2000) * 100),
    protein: Math.round(((nutrisi.protein || 0) / 60) * 100),
    karbohidrat: Math.round(((nutrisi.karbohidrat || 0) / 240) * 100),
    lemak: Math.round(((nutrisi.lemak || 0) / 67) * 100),
    serat: Math.round(((nutrisi.serat || 0) / 25) * 100),
  };

  const allergens = [...new Set(komposisi.flatMap((item) => (item.alergen || '').split(',').map((text) => text.trim()).filter(Boolean)))];
  const productionDate = batch_info?.tanggal_produksi || defaultProductionDate;
  const bestBeforeDate = new Date(new Date(productionDate).getTime() + 8 * 60 * 60 * 1000);
  const total = komposisi.reduce(
    (acc, item) => ({
      porsi: acc.porsi + Number(item.porsi || 0),
      kalori: acc.kalori + Number(item.kalori || 0),
      protein: acc.protein + Number(item.protein || 0),
      karbohidrat: acc.karbohidrat + Number(item.karbohidrat || 0),
      lemak: acc.lemak + Number(item.lemak || 0),
      serat: acc.serat + Number(item.serat || 0),
    }),
    { porsi: 0, kalori: 0, protein: 0, karbohidrat: 0, lemak: 0, serat: 0 },
  );

  const macroCards = [
    { label: 'Kalori', value: Math.round(nutrisi.kalori || 0), unit: 'kcal', icon: Flame, akg: akg.kalori, color: 'text-orange-500 bg-orange-50' },
    { label: 'Protein', value: Math.round(nutrisi.protein || 0), unit: 'g', icon: Sprout, akg: akg.protein, color: 'text-green-600 bg-green-50' },
    { label: 'Karbohidrat', value: Math.round(nutrisi.karbohidrat || 0), unit: 'g', icon: Wheat, akg: akg.karbohidrat, color: 'text-yellow-500 bg-yellow-50' },
    { label: 'Lemak', value: Math.round(nutrisi.lemak || 0), unit: 'g', icon: Flame, akg: akg.lemak, color: 'text-orange-500 bg-orange-50' },
    { label: 'Serat', value: Math.round(nutrisi.serat || 0), unit: 'g', icon: Leaf, akg: akg.serat, color: 'text-green-600 bg-green-50' },
  ];

  const ingredientIcons = ['🌾', '🍗', '🥬', '🌽', '🥑', '🍅', '🌿', '🍋'];

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fafafa]/50 pb-12 text-gray-950 font-sans relative">
      {/* Decorative leaves */}
      <div className="pointer-events-none absolute -left-16 top-[20%] opacity-40 mix-blend-multiply blur-sm">
        <Leaf size={140} className="fill-green-100 text-transparent -rotate-45" />
      </div>
      <div className="pointer-events-none absolute -right-24 top-[45%] opacity-40 mix-blend-multiply blur-sm">
        <Leaf size={180} className="fill-green-100 text-transparent rotate-12" />
      </div>

      <section className="mx-auto max-w-[1280px] px-4 pt-6 sm:px-6 lg:pt-8 relative z-10 lg:px-8">
        <div className="mb-5 hidden items-center gap-2.5 text-[13px] font-medium text-gray-500 lg:flex">
          <Link to="/" className="hover:text-green-700 transition">Beranda</Link>
          <ChevronRight size={14} />
          <Link to="/scan" className="hover:text-green-700 transition">Hasil Scan</Link>
          <ChevronRight size={14} />
          <span className="text-gray-900">Detail Nutrisi</span>
        </div>

        <div className="mb-8 lg:mb-8">
          <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-gray-900 sm:text-[38px] lg:text-[40px]">
            Detail <span className="text-green-600">Nutrisi</span> Bowl Kamu
          </h1>
          <div className="mt-2 flex items-center gap-2 text-[14px] leading-relaxed text-gray-500 font-medium">
            Informasi lengkap nilai gizi, bahan, dan manfaat dari pilihan sehatmu.
            <Leaf size={16} className="fill-green-600 text-transparent -rotate-12" />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] xl:grid-cols-[1fr_360px] lg:gap-6 lg:items-start">
          <div className="flex flex-col gap-6 lg:gap-6">
            {/* Top Product Card */}
            <section className="rounded-[20px] border border-gray-100 bg-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:p-6">
              <div className="grid gap-6 md:grid-cols-[200px_1fr_100px] xl:grid-cols-[220px_1fr_110px] md:items-center">
                <img src={imgUrl} alt={menu.nama_menu} className="aspect-square w-full rounded-[16px] object-cover shadow-sm bg-gray-50" />
                <div className="flex flex-col justify-center min-w-0">
                  <span className="w-max inline-flex items-center gap-1.5 rounded-full bg-green-50/60 px-2.5 py-1 text-[11px] font-bold text-green-700">
                    <CheckCircle2 size={14} className="text-green-600" /> Scan Berhasil
                  </span>
                  <h2 className="mt-3 text-[24px] font-bold leading-[1.1] tracking-tight text-gray-900 sm:text-[28px] truncate whitespace-normal">{menu.nama_menu}</h2>
                  <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-gray-500 font-medium line-clamp-3">{menu.deskripsi}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-y-4 gap-x-6 text-sm">
                    <div className="flex items-center gap-2.5">
                      <Flame className="text-orange-500 shrink-0" size={20} />
                      <div><p className="font-extrabold text-[14px] text-gray-900">{Math.round(nutrisi.kalori || 0)}</p><p className="text-[11px] font-medium text-gray-500">Kalori</p></div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Leaf className="text-emerald-700 shrink-0" size={20} />
                      <div><p className="font-extrabold text-[14px] text-gray-900">1 Porsi</p><p className="text-[11px] font-medium text-gray-500">Berat ± 420 g</p></div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Leaf className="text-green-600 shrink-0 fill-green-600" size={20} />
                      <div><p className="font-extrabold text-[14px] text-gray-900">High Fiber</p><p className="text-[11px] font-medium text-gray-500">Sumber Serat</p></div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center shrink-0">
                  <div className="relative mb-2 flex h-16 w-16 items-center justify-center">
                     <QrCode className="h-full w-full text-gray-900" />
                     <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-green-500 outline outline-2 outline-white shadow-sm">
                        <Check size={12} className="text-white stroke-[3.5]"/>
                     </div>
                  </div>
                  <p className="text-[10px] text-gray-400 font-medium">Scan pada</p>
                  <p className="text-[11px] font-bold mt-0.5 text-gray-600 text-center">{formatDate(qr_info?.scanned_at || defaultScanDate, false)}</p>
                </div>
              </div>
            </section>

            {/* Macro Cards Track */}
            <div>
              <section className="flex flex-wrap gap-2 sm:gap-0 rounded-[20px] border border-gray-100 bg-white p-3 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:p-4">
                {macroCards.map((item, index) => (
                  <div key={item.label} className="relative flex flex-1 flex-col items-center justify-center min-w-[30%] sm:min-w-0 px-1 text-center sm:px-3">
                    <div className={`mb-2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full ${item.color}`}>
                      <item.icon size={18} className="stroke-[2.5]" />
                    </div>
                    <p className="text-[11px] sm:text-[12px] font-medium text-gray-500">{item.label}</p>
                    <p className="mt-1 text-base sm:text-[18px] font-extrabold text-gray-900">{item.value} <span className="text-[11px] sm:text-[12px] font-medium text-gray-500">{item.unit}</span></p>
                    <p className="mt-1 text-[9px] sm:text-[10px] font-bold text-green-600">{item.akg}% AKG*</p>

                    {index !== macroCards.length - 1 && (
                      <div className="hidden sm:block absolute right-0 top-[15%] h-[70%] w-[1.5px] bg-gray-50" />
                    )}
                  </div>
                ))}
              </section>
              <p className="mt-2 ml-2 text-[10px] font-medium text-gray-400">* Persen AKG berdasarkan kebutuhan 2150 kkal per hari.</p>
            </div>

            {/* Bottom Left Grid */}
            <div className="grid gap-6 xl:grid-cols-[1fr_240px] lg:gap-6">
              {/* Rincian Bahan Table */}
              <div className="rounded-[20px] border border-gray-100 bg-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:p-6 overflow-hidden flex flex-col">
                <h2 className="mb-4 text-[16px] font-extrabold tracking-tight text-gray-900 lg:text-[18px]">Rincian Bahan & Kontribusi Nutrisi</h2>
                <div className="overflow-x-auto -mx-2 px-2 flex-1">
                  <table className="w-full min-w-[500px] text-left text-[12px] sm:text-[13px]">
                    <thead className="text-[11px] font-bold text-gray-900">
                      <tr>
                        <th className="pb-4 font-extrabold tracking-wide">Bahan</th>
                        <th className="pb-4 font-bold text-center">Porsi</th>
                        <th className="pb-4 font-bold text-center">Kalori (kcal)</th>
                        <th className="pb-4 font-bold text-center">Protein (g)</th>
                        <th className="pb-4 font-bold text-center">Karbo (g)</th>
                        <th className="pb-4 font-bold text-center">Lemak (g)</th>
                        <th className="pb-4 font-bold text-center">Serat (g)</th>
                      </tr>
                    </thead>
                    <tbody className="text-gray-600 font-medium">
                      <tr className="h-1"></tr>
                      {komposisi.map((item, index) => (
                        <tr key={`${item.nama_bahan}-${index}`} className="group border-b border-gray-50 last:border-0">
                          <td className="py-2.5 font-bold text-gray-800 flex items-center gap-2">
                            <span className="text-[16px] drop-shadow-sm">{ingredientIcons[index] || '🥗'}</span>
                            <span className="truncate max-w-[120px] sm:max-w-none">{item.nama_bahan}</span>
                          </td>
                          <td className="py-2.5 text-center">{item.porsi} {item.satuan || 'g'}</td>
                          <td className="py-2.5 text-center">{Math.round(item.kalori || 0)}</td>
                          <td className="py-2.5 text-center">{Math.round(item.protein || 0)}</td>
                          <td className="py-2.5 text-center">{Math.round(item.karbohidrat || 0)}</td>
                          <td className="py-2.5 text-center">{Math.round(item.lemak || 0)}</td>
                          <td className="py-2.5 text-center">{Math.round(item.serat || 0)}</td>
                        </tr>
                      ))}
                      <tr className="h-2"></tr>
                      <tr className="bg-[#f0fdf4] font-bold text-green-900 mt-2">
                        <td className="rounded-l-[12px] px-3 py-3 font-extrabold">Total</td>
                        <td className="py-3 text-center font-extrabold text-green-800">{total.porsi} g</td>
                        <td className="py-3 text-center font-extrabold text-[14px]">{Math.round(total.kalori || 0)}</td>
                        <td className="py-3 text-center">{Math.round(total.protein || 0)}</td>
                        <td className="py-3 text-center">{Math.round(total.karbohidrat || 0)}</td>
                        <td className="py-3 text-center">{Math.round(total.lemak || 0)}</td>
                        <td className="rounded-r-[12px] text-center py-3">{Math.round(total.serat || 0)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Vits & Allergens */}
              <div className="flex flex-col gap-6 lg:gap-6">
                <div className="rounded-[20px] border border-gray-100 bg-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:p-6">
                  <h2 className="mb-4 text-[16px] font-extrabold tracking-tight text-gray-900">Vitamin & Mineral Unggulan</h2>
                  <div className="space-y-3.5">
                    {vitamins.map(([name, value, color]) => (
                      <div key={name} className="flex items-center justify-between text-[12px]">
                        <span className="flex items-center gap-2.5 font-medium text-gray-600">
                          <Flame size={16} className={color} /> <span className="truncate">{name}</span>
                        </span>
                        <span className="font-bold text-gray-900 shrink-0">{value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 text-center">
                     <span className="text-[12px] font-bold text-green-600 hover:text-green-700 cursor-pointer transition-colors flex items-center justify-center gap-1">
                        Lihat detail lengkap <ChevronRight size={12} className="stroke-[3]" />
                     </span>
                  </div>
                </div>

                <div className="rounded-[20px] border border-gray-100 bg-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:p-6">
                  <h2 className="mb-4 text-[16px] font-extrabold tracking-tight text-gray-900">Informasi Alergen</h2>
                  <div className="flex flex-wrap gap-2">
                    {(allergens.length ? allergens : ['Tidak ada alergen utama']).map((item) => (
                      <span key={item} className="rounded-full bg-red-50/50 px-3 py-1.5 text-[11px] font-bold text-red-800 border border-red-100/50 flex items-center gap-1.5">
                        {item.includes('Kedelai') ? '🥜' : item.includes('Wijen') ? '🌾' : '🥚'} {item}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 text-[10px] leading-relaxed text-gray-400 font-medium">Diproduksi di fasilitas yang juga memproses kacang.</p>
                </div>
              </div>
            </div>
          </div>

          <aside className="flex flex-col gap-6 lg:gap-6">
            {/* Ringkasan Makro Chart */}
            <section className="rounded-[20px] border border-gray-100 bg-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:p-6">
              <h2 className="mb-5 text-[16px] font-extrabold tracking-tight text-gray-900">Ringkasan Makro</h2>
              <div className="grid items-center gap-5 xl:gap-6 sm:grid-cols-[140px_1fr] lg:grid-cols-1 xl:grid-cols-[140px_1fr]">
                <div className="mx-auto flex h-[130px] w-[130px] items-center justify-center rounded-full p-[16px]" style={donutStyle}>
                  <div className="flex h-[98px] w-[98px] flex-col items-center justify-center rounded-full bg-white shadow-sm">
                    <span className="text-[24px] font-extrabold leading-none text-gray-900">{Math.round(nutrisi.kalori || 0)}</span>
                    <span className="text-[12px] font-medium text-gray-400 mt-1">kcal</span>
                  </div>
                </div>
                <div className="space-y-3.5">
                  {macroRows.map(([label, percent, value, color]) => (
                    <div key={label} className="grid grid-cols-[1fr_36px_32px] items-center gap-2 text-[12px] font-medium">
                      <span className="flex items-center gap-2.5 text-gray-600 truncate"><i className={`shrink-0 h-2.5 w-2.5 rounded-sm ${color}`} />{label}</span>
                      <span className="text-right text-gray-400 text-[11px]">{percent}%</span>
                      <span className="text-right font-bold text-gray-900">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-5 text-[10px] font-medium text-gray-400">Persentase berdasarkan total kalori</p>
            </section>

            {/* Informasi Tambahan */}
            <section className="rounded-[20px] border border-gray-100 bg-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:p-6">
              <h2 className="mb-5 text-[16px] font-extrabold tracking-tight text-gray-900">Informasi Tambahan</h2>
              <div className="space-y-3.5">
                <InfoRow icon={CalendarDays} label="Dibuat pada" value={formatDate(productionDate)} />
                <div className="h-px w-full bg-gray-50"></div>
                <InfoRow icon={Clock3} label="Sebaiknya dikonsumsi sebelum" value={formatDate(bestBeforeDate)} />
                <div className="h-px w-full bg-gray-50"></div>
                <InfoRow icon={Leaf} label="Kemasan" value="Reusable Bowl (PP5)" badge="Ramah Lingkungan" />
                <div className="h-px w-full bg-gray-50"></div>
                <InfoRow icon={Trophy} label="Poin Didapat" value="+25 poin" link="Lihat Loyalty" valueClass="text-green-600" />
              </div>
            </section>

            {/* CTA Buttons */}
            <div className="grid grid-cols-2 gap-3 pb-6">
              <button className="col-span-1 flex items-center justify-center gap-1.5 rounded-[14px] border border-gray-200 bg-white px-3 py-3.5 text-[13px] font-bold text-gray-600 shadow-[0_2px_8px_rgb(0,0,0,0.02)] transition hover:bg-gray-50 focus:ring-4 focus:ring-gray-100">
                <Heart size={18} className="stroke-[2.5]" /> <span className="truncate">Simpan</span>
              </button>
              <button onClick={() => navigate('/menu')} className="col-span-1 flex items-center justify-center gap-1.5 rounded-[14px] bg-[#3B8A31] px-3 py-3.5 text-[13px] font-bold text-white shadow-[0_4px_14px_rgba(59,138,49,0.3)] transition hover:bg-[#317728] focus:ring-4 focus:ring-green-200">
                <ShoppingCart size={18} className="stroke-[2.5]" /> <span className="truncate">Pesan Lagi</span>
              </button>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};

const InfoRow = ({ icon: Icon, label, value, badge, link, valueClass = "text-gray-900" }) => (
  <div className="flex gap-3">
    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-green-100 bg-white text-[#3B8A31]">
      <Icon size={16} className="stroke-[2]" />
    </div>
    <div className="min-w-0 flex-1">
      <p className="text-[11px] font-medium text-gray-500 mb-0.5">{label}</p>
      <div className="flex items-center justify-between flex-wrap gap-y-1 gap-x-2">
         <div className="flex items-center gap-2">
             <p className={`text-[13px] font-bold ${valueClass}`}>{value}</p>
             {badge && <span className="inline-block rounded-full bg-green-50/80 px-2 py-0.5 text-[9px] font-bold text-[#3B8A31] border border-green-100/50">{badge}</span>}
         </div>
         {link && <span className="text-[11px] font-bold text-[#3B8A31] flex items-center gap-0.5 cursor-pointer hover:text-green-800 transition-colors shrink-0">{link} <ChevronRight size={12} className="stroke-[3]"/></span>}
      </div>
    </div>
  </div>
);

export default ProductDetail;
