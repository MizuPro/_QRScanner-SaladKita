import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Truck, ChevronRight, ExternalLink, Leaf, Phone, Info, Globe, Navigation } from 'lucide-react';
import { lokasiService } from '../../services/lokasiService';

const LokasiFoodTruck = () => {
  const [lokasi, setLokasi] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLokasi();
  }, []);

  const fetchLokasi = async () => {
    try {
      const res = await lokasiService.getLokasiAktif();
      if (res.success) {
        setLokasi(res.data);
      }
    } catch (error) {
      console.error('Gagal mengambil data lokasi:', error);
    } finally {
      setLoading(false);
    }
  };

  const openInGoogleMaps = (alamat) => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(alamat)}`, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
           <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-b-green-600"></div>
           <p className="text-gray-500 font-medium">Mencari Food Truck terdekat...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Hero Section */}
      <section className="bg-green-600 px-6 pt-12 pb-24 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-4 bg-white/20 w-fit px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm border border-white/10">
            <Truck size={14} />
            <span>Food Truck Hunt</span>
          </div>
          <h1 className="text-4xl font-extrabold mb-4">Temukan <span className="text-green-200">Salad Kita</span></h1>
          <p className="text-green-50 max-w-md text-sm leading-relaxed opacity-90">
            Cek lokasi operasional food truck kami hari ini. Kami berpindah-pindah untuk mendekatkan makanan sehat ke tempatmu!
          </p>
        </div>
        <Leaf size={160} className="absolute -right-16 -bottom-16 text-white/10 rotate-12" />
      </section>

      {/* Locations List */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Map Placeholder Card */}
          <div className="bg-white rounded-[40px] overflow-hidden shadow-xl shadow-gray-200/50 border border-gray-100 min-h-[300px] lg:min-h-full flex items-center justify-center relative">
             <div className="absolute inset-0 bg-gray-100 opacity-50 grayscale" style={{backgroundImage: 'radial-gradient(#e5e7eb 2px, transparent 2px)', backgroundSize: '20px 20px'}}></div>
             <div className="text-center p-8 relative z-10">
                <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center mb-4 mx-auto shadow-lg text-green-600">
                  <Navigation size={32} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Peta Interaktif</h3>
                <p className="text-xs text-gray-400 max-w-[200px] mx-auto leading-relaxed">Peta interaktif akan segera hadir untuk memudahkan navigasi langsung ke titik food truck.</p>
             </div>
          </div>

          {/* List of Active Locations */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-gray-800 ml-2 mb-4">Lokasi Aktif Hari Ini</h2>
            
            {lokasi.length === 0 ? (
              <div className="bg-white p-12 rounded-[40px] text-center border border-gray-100">
                 <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                   <Info size={32} />
                 </div>
                 <p className="text-gray-500 font-medium">Belum ada lokasi aktif untuk saat ini.</p>
                 <p className="text-xs text-gray-400 mt-2">Silakan cek kembali secara berkala.</p>
              </div>
            ) : (
              lokasi.map((item) => (
                <div key={item.id} className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                       <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
                         <MapPin size={24} />
                       </div>
                       <div>
                         <h3 className="font-bold text-gray-900 text-lg">{item.nama}</h3>
                         <div className="flex items-center gap-1.5 text-xs text-green-600 font-bold uppercase tracking-tighter mt-1">
                           <Clock size={12} />
                           <span>Shift: {item.jadwal}</span>
                         </div>
                       </div>
                    </div>
                    <span className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase border border-green-100">Active</span>
                  </div>

                  <p className="text-sm text-gray-500 leading-relaxed mb-6">
                    {item.alamat}
                  </p>

                  <div className="flex gap-3">
                    <button 
                      onClick={() => openInGoogleMaps(item.alamat)}
                      className="flex-1 bg-gray-900 text-white py-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-black transition-colors"
                    >
                      <Navigation size={16} />
                      Petunjuk Arah
                    </button>
                    <button className="w-12 h-12 bg-gray-50 text-gray-400 rounded-2xl flex items-center justify-center hover:bg-gray-100 transition-colors">
                      <Phone size={18} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Schedule Info */}
      <section className="max-w-7xl mx-auto px-6 mt-16">
        <div className="bg-white p-8 rounded-[40px] border border-gray-100 flex flex-col md:flex-row gap-8 items-center">
           <div className="w-20 h-20 bg-green-50 text-green-600 rounded-3xl flex items-center justify-center shrink-0">
             <Clock size={36} />
           </div>
           <div className="flex-1 text-center md:text-left">
              <h3 className="font-bold text-xl text-gray-900 mb-2">Jadwal Operasional Umum</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4 md:mb-0">Food Truck kami biasanya beroperasi di dua shift utama setiap harinya untuk menjangkau waktu sarapan dan makan sore Anda.</p>
           </div>
           <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Shift Pagi</p>
                <p className="text-sm font-black text-gray-800">07:00 - 10:00 WIB</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Shift Sore</p>
                <p className="text-sm font-black text-gray-800">15:00 - 18:00 WIB</p>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default LokasiFoodTruck;
