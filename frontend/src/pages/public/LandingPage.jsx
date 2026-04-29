import React from 'react';
import { Menu as MenuIcon, ShoppingBag, QrCode, ArrowRight, Leaf, ShieldCheck, Recycle, CheckCircle, Search, Utensils, Star, MapPin, Truck, ChevronRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    { icon: <ShieldCheck />, title: "Transparansi Nutrisi", desc: "Informasi nutrisi real-time untuk setiap bahan. Jujur & terpercaya." },
    { icon: <Star />, title: "Personalisasi Bowl", desc: "Pilih bahan, topping, dan dressing sesuai preferensi & kebutuhanmu." },
    { icon: <Recycle />, title: "Program Loyalitas Wadah", desc: "Bawa wadahmu, kumpulkan poin, dan dapatkan reward menarik!" },
    { icon: <Truck />, title: "Food Truck & Delivery", desc: "Temukan kami di lokasi terdekat atau pesan antar ke rumahmu." }
  ];

  const favoriteMenus = [
    { name: "Green Protein Bowl", kkal: "420 kkal", tag: "Tinggi Protein", price: "Rp 48.000", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400" },
    { name: "Spicy Tuna Mex Bowl", kkal: "450 kkal", tag: "Omega-3", price: "Rp 49.000", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400" },
    { name: "Quinoa Power Bowl", kkal: "380 kkal", tag: "High Fiber", price: "Rp 44.000", image: "https://images.unsplash.com/photo-1540189567-c121f585fa2a?q=80&w=400" },
    { name: "Teriyaki Chicken Bowl", kkal: "470 kkal", tag: "Seimbang", price: "Rp 47.000", image: "https://images.unsplash.com/photo-1607532941433-304659e8198a?q=80&w=400" }
  ];

  return (
    <div className="bg-white overflow-x-hidden">
      {/* --- MOBILE ONLY HEADER --- */}
      <div className="lg:hidden flex justify-between items-center px-6 py-4 sticky top-0 bg-white/80 backdrop-blur-md z-40">
        <button className="text-gray-800 p-2 -ml-2"><MenuIcon size={24} /></button>
        <div className="flex items-center gap-2 text-green-600 font-bold text-xl tracking-tight">
          <Leaf size={24} className="fill-green-600" />
          <span>Salad Kita</span>
        </div>
        <button className="relative text-gray-800 p-2 -mr-2">
          <ShoppingBag size={24} />
          <span className="absolute top-1 right-1 w-4 h-4 bg-green-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">2</span>
        </button>
      </div>

      {/* --- HERO SECTION --- */}
      <section className="relative px-6 lg:px-0 py-8 lg:py-0 lg:min-h-[600px] flex items-center overflow-hidden">
        {/* Desktop Background elements */}
        <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-1/2 bg-green-50/50 -skew-x-6 translate-x-20 z-0"></div>
        <div className="hidden lg:block absolute right-[10%] top-1/2 -translate-y-1/2 z-0 w-[500px] h-[400px] rounded-[40px] overflow-hidden shadow-2xl rotate-2">
           <img src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=800&auto=format&fit=crop" alt="Salad Truck" className="w-full h-full object-cover" />
           <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
           <div className="absolute bottom-6 left-6 text-white">
              <div className="flex items-center gap-2 bg-green-600 w-fit px-3 py-1 rounded-full text-xs font-bold mb-2">
                <Truck size={14} />
                <span>Food Truck Area</span>
              </div>
              <p className="font-bold text-lg">Eat Clean, Live Green</p>
           </div>
        </div>

        <div className="max-w-7xl mx-auto px-0 lg:px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <div className="flex items-center gap-1 text-green-700 text-xs lg:text-sm font-semibold mb-4 lg:mb-6">
              <Leaf size={16} />
              <span>Sehat. Transparan. Berkelanjutan.</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6 lg:mb-8">
              Makan Sehat,<br/>
              <span className="text-green-600">Cek Nutrisi</span> Seketika
            </h1>
            <p className="text-gray-500 text-sm lg:text-base mb-8 lg:mb-10 leading-relaxed max-w-md">
              Scan QR code pada kemasan Salad Kita untuk melihat informasi nutrisi realtime dari setiap bahan yang kamu makan.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate('/scan')}
                className="bg-green-600 text-white py-4 px-8 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-green-600/20 hover:bg-green-700 hover:scale-[1.02] active:scale-95 transition-all"
              >
                <QrCode size={24} />
                <span>Scan QR Sekarang</span>
                <ChevronRight size={20} />
              </button>
              <button className="bg-white text-green-700 border-2 border-green-100 py-4 px-8 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-green-50 hover:border-green-200 transition-all">
                <span>Lihat Menu</span>
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Mobile Hero Visuals */}
            <div className="lg:hidden mt-12 relative h-64">
                <div className="absolute left-1/2 -translate-x-1/2 w-64 h-64 bg-green-50 rounded-full overflow-hidden border-8 border-white shadow-xl">
                  <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=600" alt="Salad Bowl" className="w-full h-full object-cover" />
                </div>
                <div className="absolute right-0 bottom-4 bg-white p-3 rounded-2xl shadow-2xl border border-gray-50 w-28 transform rotate-6 animate-bounce-slow">
                   <p className="text-[9px] text-center mb-1.5 text-gray-400 font-medium">Scan info nutrisi</p>
                   <div className="aspect-square bg-gray-50 rounded-lg flex items-center justify-center p-2 mb-2">
                      <QrCode size={40} className="text-gray-800" />
                   </div>
                   <div className="flex items-center justify-center gap-1.5">
                      <Leaf size={10} className="text-green-600 fill-green-600" />
                      <span className="text-[10px] font-bold text-gray-800">Salad Kita</span>
                   </div>
                </div>
            </div>
          </div>

          {/* Desktop Bowl Section */}
          <div className="hidden lg:flex justify-center relative">
             <div className="relative z-10 w-[450px] h-[450px] bg-white rounded-full p-4 shadow-2xl border-[16px] border-white">
                <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800" alt="Bowl" className="w-full h-full object-cover rounded-full" />
                
                {/* QR Card floating on desktop bowl */}
                <div className="absolute -left-10 top-1/4 bg-white p-4 rounded-3xl shadow-2xl border border-gray-50 w-40 transform -rotate-12 hover:rotate-0 transition-transform duration-500 cursor-default">
                  <p className="text-xs text-center mb-2 text-gray-400 font-medium leading-tight">Scan untuk lihat<br/>info nutrisi lengkap</p>
                  <div className="aspect-square bg-gray-50 rounded-xl flex items-center justify-center p-3 mb-3">
                      <QrCode size={70} className="text-gray-800" />
                  </div>
                  <div className="flex items-center justify-center gap-2">
                      <Leaf size={16} className="text-green-600 fill-green-600" />
                      <span className="text-sm font-bold text-gray-800 tracking-tight">Salad Kita</span>
                  </div>
                  <p className="text-[10px] text-center text-gray-400 mt-2">Makan Sehat, Pasti Tenang.</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section className="bg-gray-50/50 py-12 lg:py-20 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, idx) => (
              <div key={idx} className="bg-white p-6 lg:p-8 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6">
                  {React.cloneElement(f.icon, { size: 28 })}
                </div>
                <h3 className="font-bold text-gray-900 mb-3 text-lg">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- HOW IT WORKS --- */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4">Cara Kerjanya</h2>
            <p className="text-gray-500 max-w-xl mx-auto">3 langkah mudah untuk mengetahui kualitas dan nutrisi makananmu secara transparan.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
             {/* Desktop connecting lines */}
             <div className="hidden lg:block absolute top-14 left-[20%] right-[20%] border-t-2 border-dashed border-green-100 z-0"></div>
             
             {[
               { icon: <QrCode />, title: "Scan QR Code", desc: "Scan QR pada kemasan Salad Kita atau masukkan kode manual.", step: "1" },
               { icon: <Search />, title: "Lihat Informasi Nutrisi", desc: "Lihat detail kalori, makro, vitamin & mineral secara real-time.", step: "2" },
               { icon: <Utensils />, title: "Makan dengan Tenang", desc: "Nikmati salad sehat dengan informasi yang jelas dan terpercaya.", step: "3" }
             ].map((s, idx) => (
               <div key={idx} className="flex flex-col items-center text-center relative z-10 px-4">
                  <div className="w-28 h-28 bg-white rounded-[40px] shadow-xl border border-gray-50 flex items-center justify-center mb-8 relative group">
                    <div className="absolute -top-3 -left-3 w-10 h-10 bg-green-600 text-white font-bold rounded-2xl flex items-center justify-center shadow-lg shadow-green-600/30">{s.step}</div>
                    {React.cloneElement(s.icon, { size: 40, className: "text-gray-700 group-hover:text-green-600 transition-colors" })}
                  </div>
                  <h3 className="font-bold text-xl text-gray-900 mb-3">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed max-w-xs">{s.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* --- MENU FAVORIT --- */}
      <section className="py-16 lg:py-24 bg-gray-50/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-2">Menu Favorit</h2>
              <p className="text-gray-500">Pilihan terbaik pelanggan Salad Kita minggu ini.</p>
            </div>
            <button className="hidden sm:flex items-center gap-2 text-green-600 font-bold hover:gap-3 transition-all">
              Lihat Semua Menu <ArrowRight size={20}/>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
             {favoriteMenus.map((menu, idx) => (
               <div key={idx} className="bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 group">
                  <div className="h-56 overflow-hidden relative">
                    <img src={menu.image} alt={menu.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-green-700 shadow-sm">{menu.tag}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-gray-900 mb-2 text-lg">{menu.name}</h3>
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
                       <span>{menu.kkal}</span>
                       <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
                       <span>Fresh Ingredients</span>
                    </div>
                    <div className="flex justify-between items-center">
                       <span className="text-orange-500 font-extrabold text-xl">{menu.price}</span>
                       <button className="w-10 h-10 bg-green-600 text-white rounded-2xl flex items-center justify-center hover:bg-green-700 active:scale-90 transition-all shadow-lg shadow-green-600/20">
                         <Leaf size={18} />
                       </button>
                    </div>
                  </div>
               </div>
             ))}
          </div>

          <button className="sm:hidden w-full mt-8 bg-white border-2 border-green-100 text-green-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2">
            Lihat Semua Menu <ArrowRight size={18}/>
          </button>
        </div>
      </section>

      {/* --- CTA / FOOTER DECORATION --- */}
      <section className="lg:hidden px-6 py-12 text-center">
         <div className="bg-green-600 rounded-[40px] p-10 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-2xl font-bold mb-4">Siap untuk Makan Sehat?</h2>
              <p className="text-green-50 text-sm mb-8">Dapatkan nutrisi terbaik untuk tubuhmu sekarang.</p>
              <button className="bg-white text-green-600 px-8 py-4 rounded-2xl font-bold w-full">Mulai Sekarang</button>
            </div>
            <Leaf size={120} className="absolute -right-10 -bottom-10 text-white/10 rotate-12" />
         </div>
      </section>
    </div>
  );
};

export default LandingPage;
