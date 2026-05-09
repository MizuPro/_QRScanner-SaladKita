import React, { useEffect, useState } from 'react';
import { QrCode, ArrowRight, Leaf, ShieldCheck, Recycle, CheckCircle, Search, Utensils, Truck, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { menuService } from '../../services/menuService';

const apiBaseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || '';

const formatPrice = (value) => `Rp ${Number(value || 0).toLocaleString('id-ID')}`;

const getMenuImageUrl = (menu) => {
  if (!menu?.foto_produk) return '';
  if (menu.foto_produk.startsWith('http')) return menu.foto_produk;
  return `${apiBaseUrl}${menu.foto_produk}`;
};

const getMenuTag = (menu) => {
  if (menu.kategori) return menu.kategori;

  const nutrition = menu.total_nutrisi || {};
  if ((nutrition.protein || 0) >= 25) return 'Tinggi Protein';
  if ((nutrition.serat || 0) >= 8) return 'High Fiber';
  if ((nutrition.kalori || 0) <= 400) return 'Low Calorie';
  return 'Balanced';
};

const MenuImage = ({ menu }) => {
  const [imageError, setImageError] = useState(false);
  const imageUrl = getMenuImageUrl(menu);

  if (!imageUrl || imageError) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-2xl bg-green-50">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-green-600 shadow-sm">
          <Leaf className="h-10 w-10 fill-green-100" />
        </div>
      </div>
    );
  }

  return (
    <img
      src={imageUrl}
      alt={menu.nama_menu}
      className="h-full w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-105"
      onError={() => setImageError(true)}
    />
  );
};

const LandingPage = () => {
  const navigate = useNavigate();
  const [favoriteMenus, setFavoriteMenus] = useState([]);
  const [loadingMenus, setLoadingMenus] = useState(true);

  const features = [
    { icon: <ShieldCheck />, title: "Transparansi Nutrisi", desc: "Informasi nutrisi real-time untuk setiap bahan. Jujur & terpercaya." },
    { icon: <Utensils />, title: "Personalisasi Bowl", desc: "Pilih bahan, topping, dan dressing sesuai preferensi & kebutuhanmu." },
    { icon: <Recycle />, title: "Program Loyalitas Wadah", desc: "Bawa wadahmu, kumpulkan poin, dan dapatkan reward menarik!" },
    { icon: <Truck />, title: "Food Truck & Delivery", desc: "Temukan kami di lokasi terdekat atau pesan antar ke rumahmu." }
  ];

  useEffect(() => {
    const fetchFavoriteMenus = async () => {
      try {
        setLoadingMenus(true);
        const res = await menuService.getAll({ status: 'AKTIF', limit: 4 });
        if (res.success) {
          setFavoriteMenus(res.data || []);
        }
      } catch (error) {
        console.error('Gagal memuat menu favorit:', error);
      } finally {
        setLoadingMenus(false);
      }
    };

    fetchFavoriteMenus();
  }, []);

  return (
    <div className="bg-white overflow-x-hidden">
      {/* --- HERO SECTION --- */}
      <section className="relative px-6 lg:px-0 py-8 lg:py-16 lg:min-h-[600px] flex flex-col justify-center overflow-hidden">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="pt-8 lg:pt-0">
            <div className="flex items-center gap-2 text-green-700 text-sm font-bold mb-4 lg:mb-6">
              <Leaf size={18} />
              <span>Sehat. Transparan. Berkelanjutan.</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-6">
              Makan Sehat,<br/>
              <span className="text-green-600">Cek Nutrisi</span> Seketika
            </h1>
            <p className="text-gray-600 text-base lg:text-lg mb-8 lg:mb-10 leading-relaxed max-w-lg">
              Scan QR code pada kemasan Salad Kita untuk melihat informasi nutrisi real-time dari setiap bahan yang kamu makan.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button 
                onClick={() => navigate('/scan')}
                className="bg-green-600 text-white py-4 px-8 rounded-xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-green-600/20 hover:bg-green-700 hover:scale-[1.02] active:scale-95 transition-all w-full sm:w-auto"
              >
                <QrCode size={22} />
                <span>Scan QR Sekarang</span>
              </button>
              <button 
                onClick={() => navigate('/menu')}
                className="bg-white text-green-700 border border-green-200 py-4 px-8 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-green-50 transition-all w-full sm:w-auto"
              >
                <span>Lihat Menu</span>
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Small Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
               <div className="flex items-start gap-3">
                 <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 shrink-0"><Leaf size={18}/></div>
                 <div>
                   <h4 className="font-bold text-gray-900 text-sm">Bahan Segar</h4>
                   <p className="text-xs text-gray-500">Dipilih Setiap Hari</p>
                 </div>
               </div>
               <div className="flex items-start gap-3">
                 <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 shrink-0"><ShieldCheck size={18}/></div>
                 <div>
                   <h4 className="font-bold text-gray-900 text-sm">Nutrisi Transparan</h4>
                   <p className="text-xs text-gray-500">Data Real-time</p>
                 </div>
               </div>
               <div className="flex items-start gap-3">
                 <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 shrink-0"><Recycle size={18}/></div>
                 <div>
                   <h4 className="font-bold text-gray-900 text-sm">Ramah Lingkungan</h4>
                   <p className="text-xs text-gray-500">Wadah Dapat Digunakan Ulang</p>
                 </div>
               </div>
            </div>
          </div>

          {/* Hero Visuals */}
          <div className="relative mt-8 lg:mt-0 flex justify-center lg:justify-end">
             <div className="relative z-10 w-full max-w-[500px]">
                {/* Background Food Truck Image (Desktop) */}
                <div className="hidden lg:block absolute -right-20 -top-10 w-[450px] h-[300px] rounded-3xl overflow-hidden shadow-lg z-0">
                  <img src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=600&auto=format&fit=crop" alt="Food Truck" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/20"></div>
                </div>

                {/* Main Bowl */}
                <div className="relative z-10 bg-white rounded-full p-4 shadow-2xl border-8 border-white w-full aspect-square max-w-[400px] mx-auto lg:ml-0">
                  <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800" alt="Salad Bowl" className="w-full h-full object-cover rounded-full" />
                </div>
                
                {/* Floating QR Card */}
                <div className="absolute left-4 lg:-left-12 top-1/2 lg:top-1/4 bg-white p-4 lg:p-5 rounded-2xl lg:rounded-3xl shadow-2xl border border-gray-100 w-36 lg:w-48 transform -rotate-6 lg:-rotate-12 z-20">
                  <p className="text-[10px] lg:text-xs text-center mb-2 lg:mb-3 text-gray-500 font-medium leading-tight">Scan untuk lihat<br/>info nutrisi lengkap</p>
                  <div className="aspect-square bg-gray-50 rounded-xl flex items-center justify-center p-2 lg:p-3 mb-2 lg:mb-3">
                      <QrCode className="w-full h-full text-gray-800" />
                  </div>
                  <div className="flex items-center justify-center gap-1.5 lg:gap-2">
                      <Leaf size={14} className="text-green-600 fill-green-600 lg:w-4 lg:h-4" />
                      <span className="text-xs lg:text-sm font-bold text-gray-800 tracking-tight">Salad Kita</span>
                  </div>
                  <p className="text-[8px] lg:text-[9px] text-center text-gray-400 mt-1 lg:mt-2 hidden lg:block">Makan Sehat, Pasti Tahu.</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, idx) => (
              <div key={idx} className="bg-white p-6 lg:p-8 rounded-3xl border border-gray-100 shadow-lg shadow-gray-100/50 hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center mb-6 shadow-md shadow-green-500/30">
                  {React.cloneElement(f.icon, { size: 24 })}
                </div>
                <h3 className="font-bold text-gray-900 mb-3 text-lg">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- HOW IT WORKS --- */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4">Cara Kerjanya</h2>
            <p className="text-gray-500">3 langkah mudah untuk nutrisi yang transparan</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
             {/* Desktop connecting lines */}
             <div className="hidden md:block absolute top-12 left-[15%] right-[15%] border-t-2 border-dashed border-green-200 z-0"></div>
             
             {[
               { icon: <QrCode />, title: "Scan QR Code", desc: "Scan QR pada kemasan Salad Kita.", step: "1" },
               { icon: <Search />, title: "Lihat Informasi Nutrisi", desc: "Lihat detail kalori, nutrisi, vitamin & mineral secara real-time.", step: "2" },
               { icon: <CheckCircle />, title: "Makan dengan Tenang", desc: "Nikmati salad sehat dengan informasi yang jelas.", step: "3" }
             ].map((s, idx) => (
               <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                     <div className="w-8 h-8 bg-green-600 text-white font-bold rounded-full flex items-center justify-center text-sm">{s.step}</div>
                  </div>
                  <div className="w-24 h-24 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center mb-6">
                    {React.cloneElement(s.icon, { size: 40, className: "text-green-600" })}
                  </div>
                  <h3 className="font-bold text-xl text-gray-900 mb-3">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed max-w-[200px]">{s.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* --- MENU FAVORIT --- */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-2">Menu Favorit</h2>
              <p className="text-gray-500">Pilihan menu aktif dari dapur Salad Kita, lengkap dengan estimasi nutrisi dari database.</p>
            </div>
            <button onClick={() => navigate('/menu')} className="hidden sm:flex items-center gap-2 text-green-600 font-bold hover:gap-3 transition-all">
              Lihat Semua Menu <ArrowRight size={20}/>
            </button>
          </div>

          {loadingMenus ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="h-80 animate-pulse rounded-[24px] border border-gray-100 bg-gray-50" />
              ))}
            </div>
          ) : favoriteMenus.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {favoriteMenus.map((menu) => {
                const nutrition = menu.total_nutrisi || {};
                const calories = Math.round(nutrition.kalori || 0);

                return (
                  <div key={menu.id} className="bg-white rounded-[24px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
                    <div className="h-48 overflow-hidden relative p-4 bg-gray-50/50">
                      <MenuImage menu={menu} />
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-gray-900 mb-2 text-base line-clamp-1">{menu.nama_menu}</h3>
                      <div className="flex items-center gap-2 text-gray-500 text-xs mb-4">
                        <span className="font-medium text-gray-700">{calories} kkal</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span className="text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{getMenuTag(menu)}</span>
                      </div>
                      <div className="flex justify-between items-center mt-auto">
                        <span className="text-orange-500 font-bold text-lg">{formatPrice(menu.harga)}</span>
                        <button onClick={() => navigate('/menu')} className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center hover:bg-green-700 active:scale-95 transition-all" aria-label={`Lihat ${menu.nama_menu}`}>
                          <span className="text-lg leading-none">+</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-gray-100 bg-gray-50 px-6 py-12 text-center">
              <Utensils className="mx-auto mb-4 h-12 w-12 text-gray-300" />
              <h3 className="text-lg font-bold text-gray-900">Belum ada menu aktif</h3>
              <p className="mt-2 text-sm text-gray-500">Menu akan muncul otomatis setelah admin mengaktifkan data menu di dashboard.</p>
            </div>
          )}

          <button onClick={() => navigate('/menu')} className="sm:hidden w-full mt-8 bg-white border border-green-200 text-green-600 py-4 rounded-xl font-bold flex items-center justify-center gap-2">
            Lihat Semua Menu <ArrowRight size={18}/>
          </button>
        </div>
      </section>

    </div>
  );
};

export default LandingPage;
