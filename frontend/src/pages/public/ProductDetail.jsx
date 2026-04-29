import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, QrCode, Flame, Dumbbell, Droplets, Wheat, Leaf, Heart, ShoppingCart, Calendar, Clock, Package, Info, Share2, Printer, ShieldCheck, MessageSquare } from 'lucide-react';
import { scanService } from '../../services/scanService';

const ProductDetail = () => {
  const { kode_qr } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProductDetail();
  }, [kode_qr]);

  const fetchProductDetail = async () => {
    try {
      setLoading(true);
      const res = await scanService.scanQR(kode_qr);
      if (res.success) {
        setData(res.data);
      } else {
        setError(res.message || 'QR Code tidak valid');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Terjadi kesalahan sistem');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
           <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-b-green-600"></div>
           <p className="text-gray-500 font-medium text-sm">Memuat data nutrisi...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mb-6 shadow-xl shadow-red-500/10">
          <QrCode size={40} />
        </div>
        <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Scan Gagal</h2>
        <p className="text-gray-500 mb-8 max-w-xs">{error}</p>
        <button onClick={() => navigate('/scan')} className="bg-green-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-green-600/20 hover:bg-green-700 transition-all">
          Coba Scan Lagi
        </button>
      </div>
    );
  }

  const { menu, batch_info, qr_info } = data;
  const nutrisi = menu.total_nutrisi;
  const totalMacros = nutrisi.protein + nutrisi.karbohidrat + nutrisi.lemak + nutrisi.serat || 1;

  const pProtein = Math.round((nutrisi.protein / totalMacros) * 100);
  const pKarbo = Math.round((nutrisi.karbohidrat / totalMacros) * 100);
  const pLemak = Math.round((nutrisi.lemak / totalMacros) * 100);
  const pSerat = Math.round((nutrisi.serat / totalMacros) * 100);

  const donutStyle = {
    background: `conic-gradient(
      #22c55e 0% ${pProtein}%, 
      #facc15 ${pProtein}% ${pProtein + pKarbo}%, 
      #f97316 ${pProtein + pKarbo}% ${pProtein + pKarbo + pLemak}%, 
      #a3e635 ${pProtein + pKarbo + pLemak}% 100%
    )`
  };

  const akg = {
    kalori: Math.round((nutrisi.kalori / 2000) * 100),
    protein: Math.round((nutrisi.protein / 60) * 100),
    karbo: Math.round((nutrisi.karbohidrat / 300) * 100),
    lemak: Math.round((nutrisi.lemak / 67) * 100),
    serat: Math.round((nutrisi.serat / 30) * 100)
  };

  const allAllergens = menu.komposisi
    .map(k => k.alergen)
    .filter(a => a)
    .flatMap(a => a.split(',').map(s => s.trim()))
    .filter((v, i, a) => a.indexOf(v) === i);

  const imgUrl = menu.foto_produk ? `http://localhost:3000${menu.foto_produk}` : 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800';

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* --- MOBILE ONLY TOP BAR --- */}
      <div className="lg:hidden flex items-center px-6 py-4 bg-white sticky top-0 z-40 border-b border-gray-100">
        <button onClick={() => navigate('/scan')} className="p-2 mr-2 text-gray-600 hover:bg-gray-50 rounded-full transition-colors"><ArrowLeft size={20} /></button>
        <div className="text-xs text-gray-500 flex gap-2">
          <span>Hasil Scan</span>
          <span className="text-gray-300">/</span>
          <span className="text-green-600 font-bold">Detail Nutrisi</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Image & Basic Info (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-[40px] p-8 shadow-xl shadow-gray-200/50 border border-gray-100 relative">
               <div className="absolute top-8 left-8 z-10 flex items-center gap-1 bg-white/90 backdrop-blur-md text-green-700 px-4 py-2 rounded-full text-xs font-bold shadow-sm border border-green-100">
                <CheckCircle2 size={14} className="fill-green-100" /> 
                <span>Scan Terverifikasi</span>
              </div>
              
              <div className="aspect-square bg-gray-50 rounded-full overflow-hidden border-[12px] border-gray-50 shadow-inner group mb-8">
                <img src={imgUrl} alt={menu.nama_menu} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>

              <div>
                <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4">{menu.nama_menu}</h1>
                <p className="text-gray-500 text-sm lg:text-base leading-relaxed mb-8">
                  {menu.deskripsi || "Nikmati perpaduan bahan segar pilihan dengan nutrisi yang terukur secara transparan untuk mendukung gaya hidup sehatmu."}
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-4 bg-orange-50 p-4 rounded-3xl border border-orange-100">
                    <div className="p-2.5 bg-white text-orange-500 rounded-2xl shadow-sm"><Flame size={24} /></div>
                    <div>
                      <p className="font-extrabold text-gray-900 text-lg">{nutrisi.kalori} <span className="text-xs font-medium text-gray-500">kkal</span></p>
                      <p className="text-[10px] text-orange-600 font-bold uppercase tracking-wider">Energi</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-green-50 p-4 rounded-3xl border border-green-100">
                    <div className="p-2.5 bg-white text-green-600 rounded-2xl shadow-sm"><Package size={24} /></div>
                    <div>
                      <p className="font-extrabold text-gray-900 text-lg">1 <span className="text-xs font-medium text-gray-500">Porsi</span></p>
                      <p className="text-[10px] text-green-600 font-bold uppercase tracking-wider">± 400 gram</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100 mt-8">
          <button 
            onClick={() => navigate(`/feedback/${kode_qr}`)}
            className="flex-1 py-4 bg-white border-2 border-green-100 text-green-600 rounded-2xl flex items-center justify-center gap-3 text-sm font-black hover:bg-green-50 transition-all shadow-sm"
          >
            <MessageSquare size={18} />
            Berikan Feedback
          </button>
          <button className="flex-1 py-4 bg-white border-2 border-gray-100 text-gray-700 rounded-2xl flex items-center justify-center gap-3 text-sm font-black hover:bg-gray-50 transition-all shadow-sm">
            <Heart size={18} />
            Simpan Menu
          </button>
          <button className="flex-[1.5] py-4 bg-green-600 text-white rounded-2xl flex items-center justify-center gap-3 text-sm font-black shadow-xl shadow-green-600/20 hover:bg-green-700 transition-all">
            <ShoppingCart size={18} />
            Pesan Lagi
          </button>
        </div>
          </div>

          {/* Right Column: Nutrition Details (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Macro Summary Chart Card */}
            <div className="bg-white rounded-[40px] p-8 shadow-xl shadow-gray-200/50 border border-gray-100">
               <div className="flex justify-between items-center mb-8">
                  <h3 className="font-extrabold text-gray-900 text-xl">Ringkasan Makro Nutrisi</h3>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-gray-50 rounded-xl text-gray-400 transition-colors"><Share2 size={18} /></button>
                    <button className="p-2 hover:bg-gray-50 rounded-xl text-gray-400 transition-colors"><Printer size={18} /></button>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                  {/* Chart */}
                  <div className="flex justify-center">
                    <div className="relative w-48 h-48 lg:w-56 lg:h-56 rounded-full flex items-center justify-center p-1.5 shadow-inner" style={donutStyle}>
                      <div className="absolute inset-0 m-6 lg:m-8 bg-white rounded-full flex flex-col items-center justify-center shadow-lg border border-gray-50">
                        <span className="font-black text-3xl lg:text-4xl text-gray-900 leading-none">{nutrisi.kalori}</span>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Kkal</span>
                      </div>
                    </div>
                  </div>

                  {/* Legends & Mini Cards */}
                  <div className="space-y-4">
                    {[
                      { label: "Protein", val: nutrisi.protein, p: pProtein, color: "bg-green-500", icon: <Dumbbell size={14}/>, akg: akg.protein },
                      { label: "Karbohidrat", val: nutrisi.karbohidrat, p: pKarbo, color: "bg-yellow-400", icon: <Wheat size={14}/>, akg: akg.karbo },
                      { label: "Lemak", val: nutrisi.lemak, p: pLemak, color: "bg-orange-500", icon: <Droplets size={14}/>, akg: akg.lemak },
                      { label: "Serat", val: nutrisi.serat, p: pSerat, color: "bg-lime-400", icon: <Leaf size={14}/>, akg: akg.serat }
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4 group">
                        <div className={`w-10 h-10 ${item.color} text-white rounded-xl flex items-center justify-center shadow-lg shadow-black/5 group-hover:scale-110 transition-transform`}>
                          {item.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-end mb-1">
                            <span className="text-xs font-bold text-gray-800 uppercase tracking-wider">{item.label}</span>
                            <span className="text-sm font-black text-gray-900">{item.val}g</span>
                          </div>
                          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                             <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.p}%` }}></div>
                          </div>
                          <p className="text-[10px] text-green-600 font-bold mt-1 uppercase tracking-tighter">{item.akg}% AKG*</p>
                        </div>
                      </div>
                    ))}
                  </div>
               </div>
               <div className="mt-8 pt-6 border-t border-gray-50 flex items-center gap-2 text-gray-400">
                  <Info size={14} />
                  <p className="text-[10px] font-medium leading-tight">*Persentase berdasarkan Angka Kecukupan Gizi (AKG) 2000 kkal per hari.</p>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Ingredients Card */}
              <div className="bg-white rounded-[40px] p-8 shadow-xl shadow-gray-200/50 border border-gray-100">
                <h3 className="font-extrabold text-gray-900 text-lg mb-6">Daftar Bahan</h3>
                <div className="space-y-4 max-h-[280px] overflow-y-auto pr-2 custom-scrollbar">
                  {menu.komposisi.map((k, i) => (
                    <div key={i} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                      <div>
                        <p className="text-sm font-bold text-gray-800">{k.nama_bahan}</p>
                        <p className="text-[10px] text-gray-400 font-medium">{k.porsi} {k.satuan}</p>
                      </div>
                      <div className="bg-green-50 px-3 py-1 rounded-full text-xs font-black text-green-700">{k.kalori} <span className="text-[8px] font-bold">kkal</span></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Batch & Safety Info Card */}
              <div className="bg-white rounded-[40px] p-8 shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col justify-between">
                <div>
                   <h3 className="font-extrabold text-gray-900 text-lg mb-6 uppercase tracking-tight">Kualitas & Kesegaran</h3>
                   <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-blue-50 text-blue-500 rounded-2xl"><Calendar size={20} /></div>
                        <div>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Tanggal Produksi</p>
                          <p className="text-sm font-black text-gray-900">{new Date(batch_info.tanggal_produksi).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                          <p className="text-xs font-bold text-blue-600 mt-1">Batch: {batch_info.kode_batch}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-yellow-50 text-yellow-500 rounded-2xl"><Clock size={20} /></div>
                        <div>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Batas Konsumsi</p>
                          <p className="text-sm font-black text-gray-900">
                            {new Date(new Date(batch_info.tanggal_produksi).getTime() + 86400000).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                          </p>
                          <p className="text-xs font-bold text-yellow-600 mt-1">Kesegaran Maksimal 24 Jam</p>
                        </div>
                      </div>
                   </div>
                </div>

                <div className="mt-8 p-4 bg-gray-50 rounded-3xl border border-gray-100">
                   <div className="flex items-center gap-2 mb-2 text-xs font-black text-gray-800 uppercase tracking-widest">
                      <ShieldCheck size={14} className="text-green-600" /> Standar Keamanan
                   </div>
                   <p className="text-[10px] text-gray-500 leading-relaxed">Produk ini telah melalui pengecekan Quality Control (QC) dan dikemas menggunakan wadah Food Grade ramah lingkungan.</p>
                </div>
              </div>
            </div>

            {/* Allergens Banner if any */}
            {allAllergens.length > 0 && (
              <div className="bg-red-50/50 border border-red-100 rounded-[32px] p-8 flex flex-col sm:flex-row gap-6 items-center">
                 <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center shadow-lg shadow-red-500/10 text-red-500 shrink-0">
                    <Info size={32} />
                 </div>
                 <div>
                    <h4 className="font-extrabold text-red-900 mb-2 uppercase tracking-tight">Perhatian: Informasi Alergen</h4>
                    <p className="text-xs text-red-700/70 leading-relaxed mb-4">Produk ini mengandung bahan-bahan berikut yang dapat memicu reaksi alergi:</p>
                    <div className="flex flex-wrap gap-2">
                       {allAllergens.map((al, i) => (
                         <span key={i} className="px-4 py-2 bg-white text-red-600 rounded-2xl text-xs font-black border border-red-100 shadow-sm">{al}</span>
                       ))}
                    </div>
                 </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Mobile Action Buttons (sticky bottom) */}
        <div className="lg:hidden fixed bottom-24 left-0 right-0 px-6 flex gap-3 z-30">
          <button className="flex-1 py-4 bg-white border-2 border-gray-100 text-gray-700 rounded-2xl flex items-center justify-center gap-2 text-sm font-black shadow-2xl">
            <Heart size={20} />
          </button>
          <button className="flex-[4] py-4 bg-green-600 text-white rounded-2xl flex items-center justify-center gap-3 text-sm font-black shadow-2xl shadow-green-600/30">
            <ShoppingCart size={20} />
            Pesan Menu Ini
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;
