/* eslint-disable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps */
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Info,
  Leaf,
  Loader2,
  Package,
  Plus,
  QrCode,
  RefreshCw,
  Scale,
  ShoppingBag,
} from 'lucide-react';
import api from '../../services/api';

const STEPS = [
  { id: 'base', title: 'Pilih Base', subtitle: 'Pilih 1 jenis base', category: 'Base', type: 'single' },
  { id: 'protein', title: 'Pilih Protein', subtitle: 'Pilih 1 jenis protein', category: 'Protein', type: 'single' },
  { id: 'sayuran', title: 'Pilih Sayuran', subtitle: 'Pilih minimal 3 jenis', category: 'Sayuran', type: 'multiple', min: 3 },
  { id: 'topping', title: 'Pilih Topping', subtitle: 'Pilih hingga 4 jenis', category: 'Topping', type: 'multiple', max: 4 },
  { id: 'dressing', title: 'Pilih Dressing', subtitle: 'Pilih 1 jenis dressing', category: 'Dressing', type: 'single' },
  { id: 'porsi', title: 'Pilih Porsi', subtitle: 'Pilih ukuran porsi', category: 'Porsi', type: 'size' },
];

const PRESETS = [
  {
    id: 'High Protein',
    icon: Activity,
    desc: 'Tinggi protein,\nmendukung aktivitas',
    picks: {
      Base: ['Romaine lettuce', 'Selada merah'],
      Protein: ['Dada ayam panggang/rebus', 'Telur rebus', 'Edamame rebus'],
      Sayuran: ['Tomat ceri', 'Timun', 'Wortel'],
      Topping: ['Alpukat', 'Edamame rebus'],
      Dressing: ['Yogurt plain', 'Jeruk nipis'],
    },
  },
  {
    id: 'Low Calorie',
    icon: Leaf,
    desc: 'Lebih rendah kalori,\nringan dan segar',
    picks: {
      Base: ['Romaine lettuce', 'Selada merah'],
      Protein: ['Telur rebus', 'Dada ayam panggang/rebus'],
      Sayuran: ['Timun', 'Tomat ceri', 'Wortel'],
      Topping: [],
      Dressing: ['Jeruk nipis', 'Yogurt plain'],
    },
  },
  {
    id: 'Balanced',
    icon: Scale,
    desc: 'Seimbang nutrisi,\npraktis dan lezat',
    picks: {
      Base: ['Romaine lettuce', 'Jagung manis rebus'],
      Protein: ['Dada ayam panggang/rebus', 'Telur rebus'],
      Sayuran: ['Tomat ceri', 'Timun', 'Wortel'],
      Topping: ['Alpukat'],
      Dressing: ['Yogurt plain', 'Jeruk nipis'],
    },
  },
];

const CATEGORY_COLORS = {
  Base: 'bg-green-600',
  Protein: 'bg-orange-500',
  Sayuran: 'bg-lime-500',
  Topping: 'bg-yellow-500',
  Dressing: 'bg-emerald-300',
};

const VISUAL_BY_CATEGORY = {
  Base: { label: 'BS', className: 'bg-green-100 text-green-700 border-green-200' },
  Protein: { label: 'PR', className: 'bg-orange-100 text-orange-700 border-orange-200' },
  Sayuran: { label: 'SY', className: 'bg-lime-100 text-lime-700 border-lime-200' },
  Topping: { label: 'TP', className: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  Dressing: { label: 'DR', className: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
};

const SERVING_BY_CATEGORY = {
  Base: 70,
  Protein: 90,
  Sayuran: 45,
  Topping: 30,
  Dressing: 20,
};

const getBuilderCategory = (bahan) => {
  const name = bahan.nama_bahan?.toLowerCase() || '';
  const category = bahan.kategori_bahan?.toLowerCase() || '';

  if (category.includes('dressing') || category.includes('seasoning') || name.includes('madu')) return 'Dressing';
  if (category.includes('protein')) return 'Protein';
  if (category.includes('lemak sehat') || name.includes('alpukat')) return 'Topping';
  if (category.includes('sayuran daun') || category.includes('karbohidrat sehat')) return 'Base';
  if (category.includes('sayuran')) return 'Sayuran';

  return 'Topping';
};

const getExtraPrice = (bahan, builderCategory) => {
  const name = bahan.nama_bahan?.toLowerCase() || '';

  if (name.includes('dada ayam')) return 8000;
  if (name.includes('telur')) return 4000;
  if (name.includes('edamame')) return 5000;
  if (name.includes('alpukat')) return 6000;
  if (name.includes('jagung')) return 3000;
  if (name.includes('selai kacang')) return 3000;
  if (name.includes('yogurt')) return 2000;
  if (name.includes('madu')) return 2000;
  if (builderCategory === 'Protein') return 5000;
  if (builderCategory === 'Topping') return 3000;

  return 0;
};

const enrichBahan = (bahan) => {
  const builderCategory = getBuilderCategory(bahan);
  const visual = VISUAL_BY_CATEGORY[builderCategory] || VISUAL_BY_CATEGORY.Topping;

  return {
    ...bahan,
    builder_category: builderCategory,
    harga_tambahan: getExtraPrice(bahan, builderCategory),
    serving_qty: SERVING_BY_CATEGORY[builderCategory] || 30,
    visual,
  };
};

const groupBahan = (items) => {
  const grouped = {
    Base: [],
    Protein: [],
    Sayuran: [],
    Topping: [],
    Dressing: [],
  };

  items.map(enrichBahan).forEach((item) => {
    grouped[item.builder_category].push(item);
  });

  Object.keys(grouped).forEach((category) => {
    grouped[category].sort((a, b) => a.nama_bahan.localeCompare(b.nama_bahan));
  });

  return grouped;
};

const getPercentage = (value, max) => Math.min(100, Math.max(0, (value / max) * 100));

const selectPreferred = (items, names, count = 1) => {
  const selected = [];
  const normalizedNames = names.map((name) => name.toLowerCase());

  normalizedNames.forEach((name) => {
    const found = items.find(
      (item) =>
        !selected.some((selectedItem) => selectedItem.id === item.id) &&
        item.nama_bahan.toLowerCase().includes(name),
    );
    if (found) selected.push(found);
  });

  if (selected.length < count) {
    items.forEach((item) => {
      if (selected.length >= count) return;
      if (!selected.some((selectedItem) => selectedItem.id === item.id)) selected.push(item);
    });
  }

  return selected.slice(0, count);
};

const IngredientVisual = ({ bahan }) => (
  <div className={`flex h-16 w-16 items-center justify-center rounded-full border text-sm font-black shadow-inner ${bahan.visual.className}`}>
    {bahan.visual.label}
  </div>
);

const PortionIcon = ({ large = false }) => (
  <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500">
    <Package className={large ? 'h-6 w-6' : 'h-5 w-5'} />
    {large && <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full bg-green-500 ring-2 ring-white" />}
  </div>
);

const BowlPreview = ({ selectedBahan }) => {
  const visibleItems = selectedBahan.slice(0, 9);

  return (
    <div className="relative flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-green-50 shadow-md">
      <div className="absolute inset-3 rounded-full bg-gradient-to-br from-green-200 via-lime-100 to-yellow-100" />
      <div className="absolute inset-6 rounded-full border-8 border-white/60" />
      {visibleItems.map((item, index) => {
        const angle = (index / Math.max(visibleItems.length, 1)) * Math.PI * 2;
        const radius = index % 2 === 0 ? 30 : 20;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        return (
          <span
            key={item.id}
            className={`absolute h-5 w-5 rounded-full border-2 border-white shadow-sm ${CATEGORY_COLORS[item.builder_category] || 'bg-green-500'}`}
            style={{ transform: `translate(${x}px, ${y}px)` }}
            title={item.nama_bahan}
          />
        );
      })}
      <Leaf className="relative z-10 h-8 w-8 fill-green-600/20 text-green-700" />
    </div>
  );
};

export default function BuatBowl() {
  const [activeStep, setActiveStep] = useState(0);
  const [bahanList, setBahanList] = useState({ Base: [], Protein: [], Sayuran: [], Topping: [], Dressing: [] });
  const [selectedBahan, setSelectedBahan] = useState([]);
  const [size, setSize] = useState('Reguler');
  const [nutrition, setNutrition] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetchingBahan, setFetchingBahan] = useState(true);
  const [activePreset, setActivePreset] = useState('Mulai dari Nol');

  const fetchBahan = async () => {
    try {
      setFetchingBahan(true);
      const res = await api.get('/bahan', { params: { limit: 100 } });
      if (res.data?.success) {
        setBahanList(groupBahan(res.data.data || []));
      }
    } catch (error) {
      console.error('Failed to fetch bahan', error);
    } finally {
      setFetchingBahan(false);
    }
  };

  const updateNutrition = async () => {
    if (selectedBahan.length === 0) {
      setNutrition(null);
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/bowl/preview', {
        items: selectedBahan.map((bahan) => ({ id: bahan.id, quantity: bahan.serving_qty })),
        size: size.toLowerCase(),
      });
      if (res.data?.success) {
        setNutrition(res.data.data);
      }
    } catch (error) {
      console.error('Failed to preview nutrition', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBahan();
  }, []);

  useEffect(() => {
    updateNutrition();
  }, [selectedBahan, size]);

  const resetBowl = () => {
    setSelectedBahan([]);
    setSize('Reguler');
    setActivePreset('Mulai dari Nol');
    setActiveStep(0);
  };

  const applyPreset = (preset) => {
    const nextSelection = [
      ...selectPreferred(bahanList.Base, preset.picks.Base, 1),
      ...selectPreferred(bahanList.Protein, preset.picks.Protein, 1),
      ...selectPreferred(bahanList.Sayuran, preset.picks.Sayuran, 3),
      ...selectPreferred(
        bahanList.Topping,
        preset.picks.Topping,
        preset.picks.Topping.length === 0 ? 0 : Math.min(2, bahanList.Topping.length),
      ),
      ...selectPreferred(bahanList.Dressing, preset.picks.Dressing, 1),
    ];

    setSelectedBahan(nextSelection);
    setActivePreset(preset.id);
    setActiveStep(0);
  };

  const toggleBahan = (bahan, stepConfig) => {
    setActivePreset('Mulai dari Nol');
    setSelectedBahan((prev) => {
      const isSelected = prev.some((item) => item.id === bahan.id);

      if (stepConfig.type === 'single') {
        const filtered = prev.filter((item) => item.builder_category !== stepConfig.category);
        return [...filtered, bahan];
      }

      if (isSelected) {
        return prev.filter((item) => item.id !== bahan.id);
      }

      const currentCategoryCount = prev.filter((item) => item.builder_category === stepConfig.category).length;
      if (stepConfig.max && currentCategoryCount >= stepConfig.max) {
        alert(`Maksimal ${stepConfig.max} pilihan untuk ${stepConfig.title}`);
        return prev;
      }

      return [...prev, bahan];
    });
  };

  const extraIngredientPrice = useMemo(
    () => selectedBahan.reduce((sum, bahan) => sum + (bahan.harga_tambahan || 0), 0),
    [selectedBahan],
  );

  const basePrice = 45000;
  const sizePrice = size === 'Large' ? 8000 : 0;
  const totalPrice = basePrice + sizePrice + extraIngredientPrice;

  const renderStepContent = (step, isMobile) => {
    if (step.id === 'porsi') {
      return (
        <div className={`grid grid-cols-2 gap-3 pb-4 ${!isMobile ? 'pt-4' : ''}`}>
          {[
            { id: 'Reguler', volume: '+/- 420 ml', large: false, price: 0 },
            { id: 'Large', volume: '+/- 600 ml', large: true, price: 8000 },
          ].map((portion) => (
            <button
              type="button"
              key={portion.id}
              onClick={() => setSize(portion.id)}
              className={`relative flex cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 bg-white p-4 text-left transition-all ${
                size === portion.id ? 'border-green-600 bg-green-50/30' : 'border-gray-100 hover:border-green-300'
              }`}
            >
              {size === portion.id && (
                <div className="absolute -right-2 -top-2 rounded-full border-2 border-white bg-green-600 p-0.5">
                  <CheckCircle2 fill="white" className="h-4 w-4 text-green-600" />
                </div>
              )}
              <PortionIcon large={portion.large} />
              <div>
                <div className="font-bold text-gray-900">{portion.id}</div>
                <div className="text-xs text-gray-500">
                  {portion.volume}
                  {portion.price > 0 && (
                    <>
                      <br />
                      <span className="font-semibold text-green-600">+ Rp {portion.price.toLocaleString('id-ID')}</span>
                    </>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      );
    }

    const items = bahanList[step.category] || [];

    if (fetchingBahan) {
      return (
        <div className="col-span-full flex items-center justify-center gap-2 py-8 text-sm text-gray-400">
          <Loader2 className="h-4 w-4 animate-spin" />
          Memuat bahan...
        </div>
      );
    }

    return (
      <div className={`grid grid-cols-2 gap-3 pb-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 md:gap-4 ${!isMobile ? 'pt-4' : ''}`}>
        {items.map((bahan) => {
          const isSelected = selectedBahan.some((item) => item.id === bahan.id);
          const extraPrice = bahan.harga_tambahan || 0;

          return (
            <button
              type="button"
              key={bahan.id}
              onClick={() => toggleBahan(bahan, step)}
              className={`group relative flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 bg-white p-3 text-center transition-all ${
                isSelected ? 'border-green-600 bg-green-50/20' : 'border-gray-100 shadow-sm hover:border-green-300 hover:shadow-md'
              }`}
            >
              {isSelected && (
                <div className="absolute -right-2 -top-2 z-10 rounded-full border-2 border-white bg-green-600 p-0.5 shadow-sm">
                  <CheckCircle2 fill="white" className="h-4 w-4 text-green-600" />
                </div>
              )}

              <IngredientVisual bahan={bahan} />

              <div className="flex w-full flex-1 flex-col justify-between">
                <span className={`line-clamp-2 text-xs font-semibold leading-tight md:text-sm ${isSelected ? 'text-green-700' : 'text-gray-800'}`}>
                  {bahan.nama_bahan}
                </span>
                <span className="mt-1 text-[10px] text-gray-400">{bahan.serving_qty} {bahan.satuan}</span>
                {extraPrice > 0 && (
                  <span className="mx-auto mt-1 inline-block rounded-md bg-orange-50 px-1.5 py-0.5 text-[10px] font-semibold text-orange-600 md:text-xs">
                    + Rp {extraPrice.toLocaleString('id-ID')}
                  </span>
                )}
              </div>
            </button>
          );
        })}
        {items.length === 0 && (
          <div className="col-span-full py-8 text-center text-sm text-gray-400">
            Belum ada bahan untuk kategori ini.
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pb-32 pt-20 font-sans lg:pb-12">
      <div className="container mx-auto mt-4 max-w-7xl px-4 lg:mt-6">
        <div className="mb-6 flex items-center gap-2 text-xs text-gray-500 md:text-sm">
          <Link to="/" className="hover:text-green-600">Beranda</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/menu" className="hover:text-green-600">Menu</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-medium text-gray-900">Buat Bowl</span>
        </div>

        <div className="flex flex-col items-start gap-8 lg:flex-row">
          <div className="w-full flex-1 space-y-6">
            <div className="mb-6">
              <h1 className="mb-3 text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl">
                Buat Bowl<br />
                <span className="inline-flex items-center gap-2 text-green-600">
                  Sesuai Kebutuhanmu
                  <Leaf className="h-8 w-8 -rotate-12 translate-y-1 fill-green-600" />
                </span>
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-gray-500 md:text-base">
                Pilih bahan favoritmu dan kami akan meracik salad bowl segar sesuai kebutuhan nutrisi dan seleramu.
              </p>
            </div>

            <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-4 hide-scrollbar sm:mx-0 sm:px-0">
              <div className="flex shrink-0 flex-col justify-center pr-2">
                <span className="hidden text-xs font-medium text-gray-500 md:block">Preset Populer<br />Pilih preset untuk memulai lebih cepat</span>
              </div>

              {PRESETS.map((preset) => (
                <button
                  type="button"
                  key={preset.id}
                  onClick={() => applyPreset(preset)}
                  className={`flex shrink-0 items-center gap-3 rounded-2xl border-2 bg-white px-4 py-3 transition-all ${
                    activePreset === preset.id ? 'border-green-600 shadow-sm' : 'border-gray-100 hover:border-green-200'
                  }`}
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full ${activePreset === preset.id ? 'bg-green-600 text-white' : 'bg-gray-50 text-green-700'}`}>
                    <preset.icon className="h-5 w-5" />
                  </div>
                  <div className="text-left">
                    <div className={`text-sm font-bold ${activePreset === preset.id ? 'text-gray-900' : 'text-gray-700'}`}>{preset.id}</div>
                    <div className="whitespace-pre-line text-[10px] leading-tight text-gray-500">{preset.desc}</div>
                  </div>
                </button>
              ))}

              <button
                type="button"
                onClick={resetBowl}
                className={`flex shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-3 transition-all ${
                  activePreset === 'Mulai dari Nol' ? 'border-green-500 bg-green-50/50' : 'border-gray-300 bg-transparent hover:border-green-400'
                }`}
              >
                <div className={`mb-1 flex h-8 w-8 items-center justify-center rounded-full ${activePreset === 'Mulai dari Nol' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                  <Plus className="h-5 w-5" />
                </div>
                <div className="text-xs font-bold text-gray-700">Mulai dari Nol</div>
                <div className="text-[9px] text-gray-500">Buat bowl sesuai keinginanmu</div>
              </button>
            </div>

            <div className="hidden rounded-3xl border border-gray-100 bg-white p-8 shadow-sm lg:block">
              {STEPS.map((step, index) => (
                <div key={step.id} className="mb-6 flex items-start gap-6 border-b border-dashed border-gray-100 pb-6 last:mb-0 last:border-0 last:pb-0">
                  <div className="flex w-48 shrink-0 gap-3 pt-4">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-600 text-sm font-bold text-white">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-gray-900">{step.title}</h3>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-gray-500">
                        {step.subtitle} <Info className="h-3 w-3 text-gray-400" />
                      </p>
                    </div>
                  </div>
                  <div className="flex-1">{renderStepContent(step, false)}</div>
                </div>
              ))}
            </div>

            <div className="space-y-3 lg:hidden">
              {STEPS.map((step, index) => (
                <div key={step.id} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                  <button
                    type="button"
                    onClick={() => setActiveStep(activeStep === index ? -1 : index)}
                    className="flex w-full items-center justify-between bg-white px-5 py-4 hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                        activeStep === index ? 'bg-green-600 text-white' : (selectedBahan.some((b) => b.builder_category === step.category) || (step.id === 'porsi' && size) ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500')
                      }`}>
                        {index + 1}
                      </div>
                      <div className="text-left">
                        <h3 className="text-sm font-bold text-gray-900">{step.title}</h3>
                        <p className="text-xs font-normal text-gray-500">{step.subtitle}</p>
                      </div>
                    </div>
                    {activeStep === index ? <ChevronUp className="h-5 w-5 text-gray-400" /> : <ChevronDown className="h-5 w-5 text-gray-400" />}
                  </button>

                  {activeStep === index && (
                    <div className="border-t border-gray-50 bg-gray-50/30 px-5 pb-5 pt-0">
                      {renderStepContent(step, true)}

                      <div className="mt-2 flex justify-end">
                        {index < STEPS.length - 1 && (
                          <button
                            type="button"
                            onClick={() => setActiveStep(index + 1)}
                            className="flex items-center gap-1.5 rounded-xl bg-gray-900 px-5 py-2 text-sm font-semibold text-white hover:bg-gray-800"
                          >
                            Lanjut <ChevronDown className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 hidden items-center justify-between gap-6 rounded-2xl border border-green-100 bg-green-50/50 p-5 lg:flex">
              <div className="flex flex-1 items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-gray-100 bg-white p-2 shadow-sm">
                  <QrCode className="h-full w-full text-gray-800" />
                </div>
                <div>
                  <h4 className="mb-0.5 max-w-sm text-sm font-bold text-green-800">Setiap bowl kustom akan mendapatkan QR Label Nutrisi</h4>
                  <p className="text-xs text-green-600/80">Scan untuk melihat informasi gizi lengkap, transparan, dan terpercaya.</p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-6">
                {[
                  [CheckCircle2, 'Transparan', 'Data gizi jelas'],
                  [Leaf, 'Terpercaya', 'Dihitung ahli gizi'],
                  [QrCode, 'Mudah Diakses', 'Cukup scan kemasan'],
                ].map(([Icon, title, desc], index) => (
                  <div key={title} className={`flex flex-col items-center gap-1 text-center ${index < 2 ? 'border-r border-green-200 pr-4' : ''}`}>
                    <Icon className="h-5 w-5 text-green-600" />
                    <span className="text-[10px] font-semibold text-green-800">{title}<br /><span className="font-normal text-green-600/70">{desc}</span></span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-10 w-full shrink-0 lg:sticky lg:top-28 lg:mb-0 lg:w-[400px]">
            <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <div className="flex items-center justify-between border-b border-gray-100 p-6">
                <h2 className="text-lg font-extrabold text-gray-900">Ringkasan Bowlmu</h2>
                <button type="button" onClick={resetBowl} className="flex items-center gap-1.5 rounded-full border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-500 transition-colors hover:text-gray-800">
                  <RefreshCw className="h-3 w-3" /> Reset
                </button>
              </div>

              <div className="p-6">
                <div className="mb-6 flex items-center gap-4">
                  <BowlPreview selectedBahan={selectedBahan} />
                  <div className="flex w-full flex-col text-sm">
                    <h3 className="mb-2 text-lg font-bold text-gray-900">{activePreset !== 'Mulai dari Nol' ? `${activePreset} Bowl` : 'Custom Bowl'}</h3>
                    <ul className="space-y-1.5 text-xs font-medium text-gray-500">
                      <li className="flex items-center gap-2"><Leaf className="h-3 w-3 text-green-600" /> {size} ({size === 'Large' ? '+/- 600' : '+/- 420'} ml)</li>
                      {selectedBahan.length > 0 ? (
                        <>
                          {selectedBahan.slice(0, 4).map((bahan) => (
                            <li key={bahan.id} className="line-clamp-1 flex items-center gap-2"><CheckCircle2 className="h-3 w-3 text-green-600" /> {bahan.nama_bahan}</li>
                          ))}
                          {selectedBahan.length > 4 && <li className="pl-5 italic text-gray-400">+ {selectedBahan.length - 4} lainnya</li>}
                        </>
                      ) : (
                        <li className="pt-1 italic text-gray-400">Belum ada bahan.</li>
                      )}
                    </ul>
                  </div>
                </div>

                <div className="mb-6 grid grid-cols-3 divide-x divide-gray-100 border-y border-gray-100 py-4">
                  {[
                    ['Kalori', Math.round(nutrition?.kalori_total || 0), 'kkal'],
                    ['Protein', Math.round(nutrition?.protein || 0), 'g'],
                    ['Serat', Math.round(nutrition?.serat || 0), 'g'],
                  ].map(([label, value, unit]) => (
                    <div key={label} className="px-2 text-center">
                      <div className="mb-1 text-xs text-gray-500">{label}</div>
                      <div className="text-base font-extrabold text-gray-900">{value} <span className="text-[10px] font-normal text-gray-500">{unit}</span></div>
                    </div>
                  ))}
                </div>

                <div className="relative mb-6">
                  {loading && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-white/60 backdrop-blur-[1px]">
                      <Loader2 className="h-6 w-6 animate-spin text-green-600" />
                    </div>
                  )}

                  <div className="mb-3 flex items-end justify-between">
                    <h4 className="text-sm font-bold text-gray-900">Estimasi Nutrisi</h4>
                    <span className="rounded bg-gray-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gray-500">Per porsi</span>
                  </div>

                  <div className="space-y-3">
                    {[
                      { label: 'Kalori', value: Math.round(nutrition?.kalori_total || 0), max: 800, unit: 'kkal', color: 'bg-green-500' },
                      { label: 'Protein', value: Math.round(nutrition?.protein || 0), max: 60, unit: 'g', color: 'bg-green-400' },
                      { label: 'Lemak', value: Math.round(nutrition?.lemak || 0), max: 30, unit: 'g', color: 'bg-green-300' },
                      { label: 'Karbohidrat', value: Math.round(nutrition?.karbohidrat || 0), max: 100, unit: 'g', color: 'bg-green-200' },
                      { label: 'Serat', value: Math.round(nutrition?.serat || 0), max: 25, unit: 'g', color: 'bg-green-600' },
                      { label: 'Natrium', value: Math.round(nutrition?.natrium || 0), max: 1500, unit: 'mg', color: 'bg-gray-300' },
                    ].map((macro) => (
                      <div key={macro.label} className="grid grid-cols-[80px_1fr_48px] items-center gap-3 text-xs">
                        <span className="flex items-center gap-1 font-medium text-gray-600">
                          {macro.label} {macro.label === 'Natrium' && <Info className="h-2.5 w-2.5 text-gray-300" />}
                        </span>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                          <div className={`h-full rounded-full transition-all duration-500 ${macro.color}`} style={{ width: `${getPercentage(macro.value, macro.max)}%` }} />
                        </div>
                        <span className="text-right font-semibold text-gray-900">{macro.value} <span className="text-[10px] font-normal text-gray-400">{macro.unit}</span></span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-center text-[9px] italic text-gray-400">
                    * Nilai gizi adalah estimasi dan dapat berubah sesuai bahan aktual.
                  </p>
                </div>

                <div className="mb-5 mt-2 flex items-center justify-between border-t border-gray-100 pt-5">
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Total Harga</h4>
                    <p className="text-[10px] text-gray-500">
                      Base Rp {basePrice.toLocaleString('id-ID')} + porsi + bahan premium
                    </p>
                  </div>
                  <div className="text-2xl font-extrabold tracking-tight text-orange-600">
                    Rp {totalPrice.toLocaleString('id-ID')}
                  </div>
                </div>

                <div className="space-y-2">
                  <button type="button" className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-3.5 font-bold text-white shadow-[0_4px_14px_rgba(22,163,74,0.3)] transition-all hover:translate-y-px hover:bg-green-700 hover:shadow-none">
                    <ShoppingBag className="h-4 w-4" /> Tambah ke Keranjang
                  </button>
                  <button type="button" className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-green-100 bg-white py-3.5 text-sm font-bold text-green-700 transition-colors hover:bg-green-50">
                    <Activity className="h-4 w-4" /> Lihat Nutrisi Lengkap
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-between border-t bg-white p-4 shadow-[0_-10px_20px_rgba(0,0,0,0.05)] lg:hidden">
        <div>
          <p className="text-xs font-medium text-gray-500">Total Harga</p>
          <p className="text-lg font-bold text-orange-600">Rp {totalPrice.toLocaleString('id-ID')}</p>
        </div>
        <button type="button" className="rounded-xl bg-green-600 px-6 py-2.5 font-bold text-white shadow-md">
          Tambah
        </button>
      </div>
    </div>
  );
}
