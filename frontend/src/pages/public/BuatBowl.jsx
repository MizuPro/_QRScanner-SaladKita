import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown, ChevronUp, CheckCircle2, ShoppingBag, Info, Leaf, ChevronRight, Activity, Loader2, Minus, Plus, RefreshCw, QrCode
} from 'lucide-react';
import api from '../../services/api';

const STEPS = [
  { id: 'base', title: 'Pilih Base', subtitle: 'Pilih 1 jenis base', category: 'Base', type: 'single' },
  { id: 'protein', title: 'Pilih Protein', subtitle: 'Pilih 1 jenis protein', category: 'Protein', type: 'single' },
  { id: 'sayuran', title: 'Pilih Sayuran', subtitle: 'Pilih minimal 3 jenis', category: 'Sayuran', type: 'multiple', min: 3 },
  { id: 'topping', title: 'Pilih Topping', subtitle: 'Pilih hingga 4 jenis', category: 'Topping', type: 'multiple', max: 4 },
  { id: 'dressing', title: 'Pilih Dressing', subtitle: 'Pilih 1 jenis dressing', category: 'Dressing', type: 'single' },
  { id: 'porsi', title: 'Pilih Porsi', subtitle: 'Pilih ukuran porsi', category: 'Porsi', type: 'size' }
];

export default function BuatBowl() {
  const [activeStep, setActiveStep] = useState(0); // For mobile accordion
  const [bahanList, setBahanList] = useState({});
  const [selectedBahan, setSelectedBahan] = useState([]);
  const [size, setSize] = useState('Reguler');
  const [nutrition, setNutrition] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activePreset, setActivePreset] = useState('Mulai dari Nol');

  useEffect(() => {
    fetchBahan();
  }, []);

  const fetchBahan = async () => {
    try {
      const res = await api.get('/bahan');
      if (res.data?.success) {
        // Group by category
        const grouped = res.data.data.reduce((acc, curr) => {
          const cat = curr.kategori_bahan || 'Lainnya';
          if (!acc[cat]) acc[cat] = [];
          acc[cat].push(curr);
          return acc;
        }, {});
        setBahanList(grouped);
      }
    } catch (error) {
      console.error('Failed to fetch bahan', error);
    }
  };

  useEffect(() => {
    updateNutrition();
  }, [selectedBahan, size]);

  const updateNutrition = async () => {
    if (selectedBahan.length === 0) {
      setNutrition(null);
      return;
    }
    setLoading(true);
    try {
      const res = await api.post('/bowl/preview', {
        items: selectedBahan.map(b => ({ id: b.id })),
        size: size.toLowerCase()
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

  const resetBowl = () => {
    setSelectedBahan([]);
    setSize('Reguler');
    setActivePreset('Mulai dari Nol');
    setActiveStep(0);
  };

  const toggleBahan = (bahan, stepConfig) => {
    setSelectedBahan(prev => {
      const isSelected = prev.some(b => b.id === bahan.id);

      if (stepConfig.type === 'single') {
        const filtered = prev.filter(b => b.kategori_bahan !== stepConfig.category);
        return [...filtered, bahan];
      } else {
        if (isSelected) {
          return prev.filter(b => b.id !== bahan.id);
        } else {
          const currentCategoryCount = prev.filter(b => b.kategori_bahan === stepConfig.category).length;
          if (stepConfig.max && currentCategoryCount >= stepConfig.max) {
            alert(`Maksimal ${stepConfig.max} pilihan untuk ${stepConfig.title}`);
            return prev;
          }
          return [...prev, bahan];
        }
      }
    });
  };

  const getBahanImage = (namaBahan) => {
    // Return placeholder image since API DB doesn't have images for bahan yet
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(namaBahan)}&background=f0fdf4&color=166534&rounded=true&size=128`;
  };

  const renderStepContent = (step, isMobile) => {
    if (step.id === 'porsi') {
      return (
        <div className={`grid grid-cols-2 gap-3 pb-4 ${!isMobile ? 'pt-4' : ''}`}>
          <div
            onClick={() => setSize('Reguler')}
            className={`relative p-4 border-2 rounded-2xl cursor-pointer flex items-center justify-center gap-3 transition-all bg-white ${
              size === 'Reguler' ? 'border-green-600 bg-green-50/30' : 'border-gray-100 hover:border-green-300'
            }`}
          >
            {size === 'Reguler' && (
              <div className="absolute -top-2 -right-2 bg-green-600 rounded-full p-0.5 border-2 border-white">
                <CheckCircle2 fill="white" className="w-4 h-4 text-green-600" />
              </div>
            )}
            <div className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full text-gray-500">
               {/* placeholder icon */}
               <div className="w-4 h-5 border-2 border-current rounded-sm"></div>
            </div>
            <div className="text-left">
              <div className="font-bold text-gray-900">Reguler</div>
              <div className="text-xs text-gray-500">± 420 ml</div>
            </div>
          </div>

          <div
            onClick={() => setSize('Large')}
            className={`relative p-4 border-2 rounded-2xl cursor-pointer flex items-center justify-center gap-3 transition-all bg-white ${
              size === 'Large' ? 'border-green-600 bg-green-50/30' : 'border-gray-100 hover:border-green-300'
            }`}
          >
            {size === 'Large' && (
              <div className="absolute -top-2 -right-2 bg-green-600 rounded-full p-0.5 border-2 border-white">
                <CheckCircle2 fill="white" className="w-4 h-4 text-green-600" />
              </div>
            )}
            <div className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full text-gray-500">
               {/* placeholder icon */}
               <div className="w-5 h-6 border-2 border-current rounded-sm"></div>
            </div>
            <div className="text-left">
              <div className="font-bold text-gray-900">Large</div>
              <div className="text-xs text-gray-500">± 600 ml<br/><span className="text-green-600 font-semibold">+ Rp 8.000</span></div>
            </div>
          </div>
        </div>
      );
    }

    const items = bahanList[step.category] || [];

    return (
      <div className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3 md:gap-4 pb-4 ${!isMobile ? 'pt-4' : ''}`}>
        {items.map(bahan => {
          const isSelected = selectedBahan.some(b => b.id === bahan.id);
          // Dummy harga tambahan visual based on string length just for UI mockup matching if not in DB
          const hasExtraPrice = bahan.nama_bahan.length % 3 === 0;
          const extraPrice = hasExtraPrice ? (bahan.nama_bahan.length * 1000) : 0;

          return (
            <div
              key={bahan.id}
              onClick={() => toggleBahan(bahan, step)}
              className={`relative p-3 border-2 rounded-2xl cursor-pointer flex flex-col items-center text-center gap-2 transition-all bg-white group ${
                isSelected ? 'border-green-600 bg-green-50/20' : 'border-gray-100 hover:border-green-300 shadow-sm hover:shadow-md'
              }`}
            >
              {isSelected && (
                <div className="absolute -top-2 -right-2 bg-green-600 rounded-full p-0.5 border-2 border-white z-10 shadow-sm">
                  <CheckCircle2 fill="white" className="w-4 h-4 text-green-600" />
                </div>
              )}

              <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center overflow-hidden mb-1">
                <img src={getBahanImage(bahan.nama_bahan)} alt={bahan.nama_bahan} className="w-full h-full object-cover mix-blend-multiply opacity-90 group-hover:scale-110 transition-transform duration-300" />
              </div>

              <div className="flex flex-col flex-1 justify-between w-full">
                <span className={`text-xs md:text-sm font-semibold leading-tight line-clamp-2 ${isSelected ? 'text-green-700' : 'text-gray-800'}`}>
                  {bahan.nama_bahan}
                </span>
                {extraPrice > 0 && (
                  <span className="text-[10px] md:text-xs text-orange-600 font-semibold mt-1 bg-orange-50 px-1.5 py-0.5 rounded-md inline-block mx-auto">
                    + Rp {extraPrice.toLocaleString('id-ID')}
                  </span>
                )}
              </div>
            </div>
          );
        })}
        {items.length === 0 && (
          <div className="col-span-full py-8 text-center text-gray-400 text-sm">
            Belum ada bahan untuk kategori ini.
          </div>
        )}
      </div>
    );
  };

  const basePrice = 45000;
  const totalPrice = basePrice + (size === 'Large' ? 8000 : 0);

  const getPercentage = (value, max) => Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className="min-h-screen bg-gray-50/50 pt-20 pb-32 lg:pb-12 font-sans">
      <div className="container mx-auto px-4 max-w-7xl mt-4 lg:mt-6">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs md:text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-green-600">Beranda</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/menu" className="hover:text-green-600">Menu</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-gray-900 font-medium">Buat Bowl</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* LEFT CONTENT */}
          <div className="flex-1 w-full space-y-6">

            {/* Header Titles */}
            <div className="mb-6">
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-3">
                Buat Bowl<br/>
                <span className="text-green-600 inline-flex items-center gap-2">
                  Sesuai Kebutuhanmu
                  <Leaf className="w-8 h-8 fill-green-600 translate-y-1 -rotate-12" />
                </span>
              </h1>
              <p className="text-gray-500 text-sm md:text-base max-w-xl leading-relaxed">
                Pilih bahan favoritmu dan kami akan meracik salad bowl segar sesuai kebutuhan nutrisi dan seleramu.
              </p>
            </div>

            {/* Presets - Horizontal scroll on mobile */}
            <div className="flex gap-3 overflow-x-auto pb-4 hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
              <div className="flex-shrink-0 flex flex-col justify-center pr-2">
                <span className="text-xs text-gray-500 font-medium hidden md:block">Preset Populer<br/>Pilih preset untuk memulai lebih cepat</span>
              </div>

              {[
                { id: 'High Protein', icon: '💪', desc: 'Tinggi protein,\nmendukung otot' },
                { id: 'Low Calorie', icon: '🍃', desc: 'Lebih rendah kalori,\nringan & sehat' },
                { id: 'Balanced', icon: '⚖️', desc: 'Seimbang nutrisi,\npraktis & lezat' }
              ].map(preset => (
                <button
                  key={preset.id}
                  onClick={() => { setActivePreset(preset.id); /* Add dummy logic to prepopulate later */ }}
                  className={`flex-shrink-0 flex items-center gap-3 px-4 py-3 border-2 rounded-2xl transition-all ${
                    activePreset === preset.id ? 'border-green-600 bg-white shadow-sm' : 'border-gray-100 bg-white hover:border-green-200'
                  }`}
                >
                  <div className="text-3xl">{preset.icon}</div>
                  <div className="text-left">
                    <div className={`font-bold text-sm ${activePreset === preset.id ? 'text-gray-900' : 'text-gray-700'}`}>{preset.id}</div>
                    <div className="text-[10px] text-gray-500 whitespace-pre-line leading-tight">{preset.desc}</div>
                  </div>
                </button>
              ))}

              <button
                onClick={resetBowl}
                className={`flex-shrink-0 flex flex-col items-center justify-center px-4 py-3 border-2 rounded-2xl border-dashed transition-all ${
                  activePreset === 'Mulai dari Nol' ? 'border-green-500 bg-green-50/50' : 'border-gray-300 hover:border-green-400 bg-transparent'
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 ${activePreset === 'Mulai dari Nol' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                  <Plus className="w-5 h-5"/>
                </div>
                <div className="font-bold text-xs text-gray-700">Mulai dari Nol</div>
                <div className="text-[9px] text-gray-500">Buat bowl sesuai keinginanmu</div>
              </button>
            </div>

            {/* Desktop Layout - Flat Steps */}
            <div className="hidden lg:block bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              {STEPS.map((step, index) => (
                <div key={step.id} className="flex items-start gap-6 border-b border-gray-100 border-dashed last:border-0 pb-6 mb-6 last:pb-0 last:mb-0">
                  {/* Left Label */}
                  <div className="w-48 flex-shrink-0 flex gap-3 pt-4">
                    <div className="w-7 h-7 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-base">{step.title}</h3>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                        {step.subtitle} <Info className="w-3 h-3 text-gray-400" />
                      </p>
                    </div>
                  </div>
                  {/* Right Content */}
                  <div className="flex-1">
                    {renderStepContent(step, false)}
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Layout - Accordion Steps */}
            <div className="lg:hidden space-y-3">
              {STEPS.map((step, index) => (
                <div key={step.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <button
                    onClick={() => setActiveStep(activeStep === index ? -1 : index)}
                    className="w-full px-5 py-4 flex items-center justify-between bg-white hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                        activeStep === index ? 'bg-green-600 text-white' : (selectedBahan.some(b => b.kategori_bahan === step.category) || (step.id==='porsi' && size) ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500')
                      }`}>
                        {index + 1}
                      </div>
                      <div className="text-left">
                         <h3 className="font-bold text-gray-900 text-sm">{step.title}</h3>
                         <p className="text-xs text-gray-500 font-normal">{step.subtitle}</p>
                      </div>
                    </div>
                    {activeStep === index ? (
                      <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </button>

                  {activeStep === index && (
                    <div className="px-5 pb-5 pt-0 border-t border-gray-50 bg-gray-50/30">
                      {renderStepContent(step, true)}

                      <div className="mt-2 flex justify-end">
                        {index < STEPS.length - 1 && (
                          <button
                            onClick={() => setActiveStep(index + 1)}
                            className="px-5 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-sm font-semibold flex items-center gap-1.5"
                          >
                            Lanjut <ChevronDown className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Bottom Banner Full Width (Desktop Bottom inside left col, or we can put it outside) */}
            <div className="hidden lg:flex items-center bg-green-50/50 rounded-2xl border border-green-100 p-5 mt-6 justify-between gap-6">
              <div className="flex items-center gap-4 flex-1">
                 <div className="w-14 h-14 bg-white rounded-xl p-2 border border-gray-100 flex-shrink-0 shadow-sm flex items-center justify-center">
                    <QrCode className="w-full h-full text-gray-800" />
                 </div>
                 <div>
                   <h4 className="font-bold text-green-800 text-sm mb-0.5 max-w-sm">Setiap bowl kustom akan mendapatkan QR Label Nutrisi</h4>
                   <p className="text-xs text-green-600/80">Scan untuk melihat informasi gizi lengkap, transparan, dan terpercaya.</p>
                 </div>
              </div>
              <div className="flex items-center gap-6 justify-end">
                 <div className="flex flex-col items-center text-center gap-1 pr-4 border-r border-green-200">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span className="text-[10px] font-semibold text-green-800">Transparan<br/><span className="text-green-600/70 font-normal">Data gizi jelas</span></span>
                 </div>
                 <div className="flex flex-col items-center text-center gap-1 pr-4 border-r border-green-200">
                    <Leaf className="w-5 h-5 text-green-600 fill-green-600/20" />
                    <span className="text-[10px] font-semibold text-green-800">Terpercaya<br/><span className="text-green-600/70 font-normal">Dihitung ahli gizi</span></span>
                 </div>
                 <div className="flex flex-col items-center text-center gap-1">
                    <QrCode className="w-5 h-5 text-green-600" />
                    <span className="text-[10px] font-semibold text-green-800">Mudah Diakses<br/><span className="text-green-600/70 font-normal">Cukup scan kemasan</span></span>
                 </div>
              </div>
            </div>

          </div>

          {/* RIGHT CONTENT - SIDEBAR */}
          <div className="w-full lg:w-[400px] flex-shrink-0 lg:sticky top-28 mb-10 lg:mb-0">
            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden">

              {/* Sidebar Header */}
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                 <h2 className="text-lg font-extrabold text-gray-900">Ringkasan Bowlmu</h2>
                 <button onClick={resetBowl} className="text-xs font-semibold flex items-center gap-1.5 text-gray-500 hover:text-gray-800 border border-gray-200 px-3 py-1.5 rounded-full transition-colors">
                    <RefreshCw className="w-3 h-3" /> Reset
                 </button>
              </div>

              <div className="p-6">

                {/* Visual Preview */}
                <div className="flex items-center gap-4 mb-6">
                   <div className="w-28 h-28 flex-shrink-0 bg-gray-50 rounded-full border-4 border-white shadow-md relative overflow-hidden flex items-center justify-center">
                     {/* Replace with real dynamic image later */}
                     <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=300&fit=crop" alt="Bowl" className="w-full h-full object-cover" />
                   </div>
                   <div className="flex flex-col text-sm w-full">
                     <h3 className="font-bold text-gray-900 text-lg mb-2">{activePreset !== 'Mulai dari Nol' ? `${activePreset} Bowl` : 'Custom Bowl'}</h3>
                     <ul className="text-xs text-gray-500 font-medium space-y-1.5">
                       <li className="flex items-center gap-2"><Leaf className="w-3 h-3 text-green-600" /> {size} (± {size==='Large'?600:420} ml)</li>
                       {selectedBahan.length > 0 ? (
                         <>
                           {selectedBahan.slice(0,4).map(b => (
                             <li key={b.id} className="flex items-center gap-2 line-clamp-1"><CheckCircle2 className="w-3 h-3 text-green-600" /> {b.nama_bahan}</li>
                           ))}
                           {selectedBahan.length > 4 && <li className="text-gray-400 italic pl-5">+ {selectedBahan.length - 4} lainnya</li>}
                         </>
                       ) : (
                         <li className="text-gray-400 italic pt-1">Belum ada bahan.</li>
                       )}
                     </ul>
                   </div>
                </div>

                {/* Macro Summary Row */}
                <div className="grid grid-cols-3 divide-x divide-gray-100 border-y border-gray-100 py-4 mb-6">
                   <div className="text-center px-2">
                     <div className="text-xs text-gray-500 mb-1">Kalori</div>
                     <div className="font-extrabold text-gray-900 text-base">{Math.round(nutrition?.kalori_total || 0)} <span className="text-[10px] font-normal text-gray-500">kkal</span></div>
                   </div>
                   <div className="text-center px-2">
                     <div className="text-xs text-gray-500 mb-1">Protein</div>
                     <div className="font-extrabold text-gray-900 text-base">{Math.round(nutrition?.protein || 0)} <span className="text-[10px] font-normal text-gray-500">g</span></div>
                   </div>
                   <div className="text-center px-2">
                     <div className="text-xs text-gray-500 mb-1">Serat</div>
                     <div className="font-extrabold text-gray-900 text-base">{Math.round(nutrition?.serat || 0)} <span className="text-[10px] font-normal text-gray-500">g</span></div>
                   </div>
                </div>

                {/* Nutrition Progress Bars */}
                <div className="mb-6 relative">
                  {loading && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] flex items-center justify-center z-10 rounded-xl">
                      <Loader2 className="w-6 h-6 text-green-600 animate-spin" />
                    </div>
                  )}

                  <div className="flex justify-between items-end mb-3">
                    <h4 className="font-bold text-gray-900 text-sm">Estimasi Nutrisi</h4>
                    <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded uppercase font-semibold tracking-wider">Per porsi</span>
                  </div>

                  <div className="space-y-3">
                    {[
                      { label: 'Kalori', value: Math.round(nutrition?.kalori_total || 0), max: 800, unit: 'kkal', color: 'bg-green-500' },
                      { label: 'Protein', value: Math.round(nutrition?.protein || 0), max: 60, unit: 'g', color: 'bg-green-400' },
                      { label: 'Lemak', value: Math.round(nutrition?.lemak || 0), max: 30, unit: 'g', color: 'bg-green-300' },
                      { label: 'Karbohidrat', value: Math.round(nutrition?.karbohidrat || 0), max: 100, unit: 'g', color: 'bg-green-200' },
                      { label: 'Serat', value: Math.round(nutrition?.serat || 0), max: 25, unit: 'g', color: 'bg-green-600' },
                      { label: 'Natrium', value: Math.round(nutrition?.natrium || 0), max: 1500, unit: 'mg', color: 'bg-gray-300' },
                    ].map(macro => (
                      <div key={macro.label} className="grid grid-cols-[80px_1fr_40px] gap-3 items-center text-xs">
                        <span className="text-gray-600 font-medium flex items-center gap-1">
                          {macro.label} {macro.label === 'Natrium' && <Info className="w-2.5 h-2.5 text-gray-300"/>}
                        </span>
                        <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                           <div
                             className={`h-full ${macro.color} rounded-full transition-all duration-500`}
                             style={{ width: `${getPercentage(macro.value, macro.max)}%` }}
                           ></div>
                        </div>
                        <span className="text-right font-semibold text-gray-900">{macro.value} <span className="text-[10px] text-gray-400 font-normal">{macro.unit}</span></span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[9px] text-gray-400 italic mt-3 text-center">
                    * Nilai gizi adalah estimasi dan dapat berubah sesuai bahan aktual.
                  </p>
                </div>

                {/* Harga & Actions */}
                <div className="border-t border-gray-100 flex items-center justify-between pt-5 mb-5 mt-2">
                   <div>
                     <h4 className="font-bold text-gray-900 text-sm">Total Harga</h4>
                     <p className="text-[10px] text-gray-500">Sudah termasuk kemasan eco-friendly</p>
                   </div>
                   <div className="text-2xl font-extrabold text-orange-600 tracking-tight">
                     Rp {totalPrice.toLocaleString('id-ID')}
                   </div>
                </div>

                <div className="space-y-2">
                  <button className="w-full py-3.5 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-all shadow-[0_4px_14px_rgba(22,163,74,0.3)] hover:shadow-none hover:translate-y-px flex items-center justify-center gap-2">
                    <ShoppingBag className="w-4 h-4" /> Tambah ke Keranjang
                  </button>
                  <button className="w-full py-3.5 bg-white border-2 border-green-100 text-green-700 hover:bg-green-50 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 text-sm">
                    <Activity className="w-4 h-4" /> Lihat Nutrisi Lengkap
                  </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Fixed Bottom bar (only partial view if needed) */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t lg:hidden shadow-[0_-10px_20px_rgba(0,0,0,0.05)] z-40 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-500 font-medium">Total Harga</p>
          <p className="text-lg font-bold text-orange-600">Rp {totalPrice.toLocaleString('id-ID')}</p>
        </div>
        <div className="flex gap-2">
          {/* Action on mobile scrolls back to top or opens full summary drawer */}
          <button className="px-6 py-2.5 bg-green-600 text-white rounded-xl font-bold shadow-md">
            Tambah
          </button>
        </div>
      </div>
    </div>
  );
}

