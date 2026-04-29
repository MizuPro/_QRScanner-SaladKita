import React, { useState, useEffect } from 'react';
import {
  User, Star, Clock, Gift, Settings, HelpCircle, LogOut, ChevronRight,
  MapPin, Leaf, CheckCircle2, XCircle, TrendingUp, RefreshCw, Smartphone
} from 'lucide-react';
import api from '../../services/api';

export default function Loyalty() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hardcode data as per the instruction: "data dummy/statis untuk keperluan tugas akhir"
  const data = {
    pelanggan: {
      nama: "Ani Sehat",
      status: "Member Aktif",
      tanggal_bergabung: "12 Maret 2024"
    },
    ringkasan: {
      poin: "1.250",
      setara_rp: "12.500",
      berlaku_hingga: "31 Des 2025",
      level: "Hijau Sehat",
      info_level: "Anda berada di Level 2",
      progress_teks: "1.250 / 2.000 poin ke Level 3",
      progress_level: 62.5,
      wadah_dikembalikan: 8,
      pesan_wadah: "Terima kasih sudah berkontribusi",
      terakhir_wadah: "20 Mei 2025",
      progress_reward: 60,
      pesan_reward: "Kumpulkan 750 poin lagi untuk voucher Rp 25.000"
    },
    riwayat: [
      { id: 1, img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=100&q=80", nama: "Spicy Tuna Mes Bowl", sub_kal: "420 kkal", tanggal: "20 Mei 2025", waktu: "12:45", kalori: "450 kkal", status: "Selesai" },
      { id: 2, img: "https://images.unsplash.com/photo-1540420773420-3366772f494f?w=100&q=80", nama: "Green Protein Bowl", sub_kal: "420 kkal", tanggal: "18 Mei 2025", waktu: "11:20", kalori: "420 kkal", status: "Selesai" },
      { id: 3, img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&q=80", nama: "Quinoa Power Bowl", sub_kal: "380 kkal", tanggal: "15 Mei 2025", waktu: "17:10", kalori: "380 kkal", status: "Selesai" },
      { id: 4, img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=100&q=80", nama: "Teriyaki Chicken Bowl", sub_kal: "470 kkal", tanggal: "12 Mei 2025", waktu: "13:05", kalori: "470 kkal", status: "Selesai" },
      { id: 5, img: "https://images.unsplash.com/photo-1540420773420-3366772f494f?w=100&q=80", nama: "Chicken Caesar Bowl", sub_kal: "430 kkal", tanggal: "10 Mei 2025", waktu: "18:30", kalori: "430 kkal", status: "Dibatalkan" }
    ],
    pengembalian: {
      total: 8,
      poin_didapat: "+25",
      menunggu: 2,
      dampak: {
        plastik: "0,48 kg",
        emisi: "2,1 kg CO₂e",
        hari: 8
      }
    }
  };

  const rewards = [
    { id: 1, nama: "Diskon Rp 10.000", deskripsi: "Min. pembelian Rp 50.000", poin: 1000, ikon: "🎟️", warna_bg: "bg-orange-50", warna_ikon: "text-orange-500" },
    { id: 2, nama: "Gratis Topping Avocado", deskripsi: "Berlaku untuk semua menu", poin: 700, ikon: "🥑", warna_bg: "bg-green-50", warna_ikon: "text-green-500" },
    { id: 3, nama: "Diskon Rp 25.000", deskripsi: "Min. pembelian Rp 100.000", poin: 2000, ikon: "🎟️", warna_bg: "bg-yellow-50", warna_ikon: "text-yellow-500" },
    { id: 4, nama: "Gratis Minuman Detox", deskripsi: "Berlaku untuk semua menu", poin: 1200, ikon: "🍹", warna_bg: "bg-blue-50", warna_ikon: "text-blue-500" },
    { id: 5, nama: "Member Special", deskripsi: "Double Poin di Hari Ulang Tahun", poin: "-", ikon: "👑", warna_bg: "bg-purple-50", warna_ikon: "text-purple-500" }
  ];

  const SIDEBAR_MENU = [
    { icon: Star, label: 'Ringkasan Loyalty', active: true },
    { icon: Clock, label: 'Riwayat Scan & Pesanan' },
    { icon: RefreshCw, label: 'Pengembalian Wadah' },
    { icon: Gift, label: 'Voucher Saya' },
    { icon: User, label: 'Profil Saya' },
    { icon: Settings, label: 'Pengaturan Notifikasi' },
    { icon: HelpCircle, label: 'Bantuan & FAQ' },
  ];

  return (
    <div className="min-h-screen bg-white pt-20 pb-32 lg:pb-12 font-sans">
      <div className="container mx-auto px-4 max-w-[1280px] mt-4 lg:mt-6">

        {/* Mobile Layout Title & Profile Card (Shows only on mobile) */}
        <div className="lg:hidden mb-6">
          <h1 className="text-3xl font-extrabold text-gray-900 leading-tight mb-2">Loyalty &<br/><span className="text-green-600 relative">Riwayat Aktivitas<span className="absolute -top-1 -right-3 text-green-400 text-lg">✨</span></span></h1>
          <p className="text-gray-500 text-sm mb-6 leading-relaxed">Kumpulkan poin, kembalikan wadah, dan nikmati manfaat sehat bersama Salad Kita.</p>

          <div className="bg-white border border-gray-100 p-5 rounded-3xl shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] relative">
            <div className="flex items-center gap-4 mb-4">
               <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                 <Leaf className="w-6 h-6 text-green-600" />
               </div>
               <div className="flex-1">
                  <div className="text-xs text-gray-500 mb-0.5">Halo,</div>
                  <h2 className="font-bold text-gray-900 text-xl leading-tight mb-1.5">{data.pelanggan.nama}</h2>
                  <div className="text-[10px] text-green-700 bg-green-50 px-2.5 py-1 rounded-full font-bold inline-flex items-center gap-1 border border-green-100">
                    <Star className="w-3 h-3 fill-green-600 text-green-600" />
                    {data.pelanggan.status}
                  </div>
               </div>
               <button className="text-green-600">
                 <ChevronRight className="w-6 h-6" />
               </button>
            </div>
            <div className="text-xs text-gray-500 pt-4 border-t border-gray-50">
              Bergabung sejak<br/><span className="font-medium text-gray-700">{data.pelanggan.tanggal_bergabung}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 items-start">

          {/* SIDEBAR LEFT (Desktop Only) */}
          <div className="hidden lg:block w-[320px] flex-shrink-0">
            <div className="bg-gray-50/50 rounded-[32px] p-6 lg:p-8">
              <div className="text-center mb-8 hidden lg:block">
                 <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 p-4 border-2 border-white shadow-sm">
                   <Leaf className="w-full h-full text-green-600" />
                 </div>
                 <div className="text-sm text-gray-500 mb-1">Halo,</div>
                 <h2 className="font-bold text-gray-900 text-2xl mb-2">{data.pelanggan.nama}</h2>
                 <div className="text-xs text-green-700 bg-green-100/50 px-3 py-1 rounded-full font-semibold inline-flex items-center gap-1.5 border border-green-200 mb-4">
                   <Star className="w-3.5 h-3.5 fill-green-600 text-green-600" />
                   {data.pelanggan.status}
                 </div>
                 <p className="text-xs text-gray-400">Bergabung sejak<br/>{data.pelanggan.tanggal_bergabung}</p>
              </div>

              <div className="space-y-1">
                 <div className="text-sm font-bold text-gray-900 mb-4 hidden lg:block">Menu Akun</div>
                 {SIDEBAR_MENU.map((menu, idx) => (
                   <button key={idx} className={`w-full flex items-center justify-between p-3.5 rounded-2xl transition-colors ${menu.active ? 'bg-white text-green-700 font-bold shadow-sm' : 'text-gray-500 hover:bg-white hover:text-gray-900 font-medium'}`}>
                     <div className="flex items-center gap-3">
                       <menu.icon className={`w-5 h-5 ${menu.active ? 'text-green-600' : 'text-gray-400'}`} />
                       <span className="text-sm">{menu.label}</span>
                     </div>
                     {menu.active && <ChevronRight className="w-4 h-4 text-green-600" />}
                   </button>
                 ))}

                 <div className="my-4 border-t border-gray-100"></div>

                 <button className="w-full flex items-center gap-3 p-3.5 rounded-2xl text-gray-500 hover:bg-white hover:text-gray-900 font-medium transition-colors mt-2">
                   <LogOut className="w-5 h-5" />
                   <span className="text-sm">Keluar</span>
                 </button>
              </div>
            </div>
          </div>

          {/* MAIN CONTENT RIGHT */}
          <div className="flex-1 w-full flex flex-col gap-6 lg:gap-8">

            {/* Title Section (Desktop Only) */}
            <div className="hidden lg:block">
              <h1 className="text-[32px] lg:text-[40px] font-extrabold text-gray-900 leading-tight">Loyalty &<br/><span className="text-green-600 relative">Riwayat Aktivitas<span className="absolute -top-1 -right-4 text-green-400">✨</span></span></h1>
              <p className="text-gray-600 mt-3 text-sm lg:text-base max-w-xl">Kumpulkan poin, kembalikan wadah, dan nikmati manfaat sehat bersama Salad Kita.</p>
            </div>

            {/* 4 Card Stats 2x2 Grid */}
            <div className="grid grid-cols-2 gap-3 lg:gap-6">

              {/* Poin Saya */}
              <div className="bg-white p-4 lg:p-6 rounded-2xl lg:rounded-3xl shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] lg:shadow-sm border border-gray-100 relative overflow-hidden flex flex-col justify-between">
                <div className="text-[11px] lg:text-sm text-gray-900 font-bold mb-3 lg:mb-6 pr-6">Poin Saya</div>
                <div className="absolute top-4 lg:top-6 right-4 lg:right-6">
                  <Star className="w-4 h-4 lg:w-6 lg:h-6 text-green-600" />
                </div>
                <div>
                  <div className="flex items-baseline gap-1 lg:gap-2 mb-1 lg:mb-2">
                    <div className="text-2xl lg:text-[40px] font-extrabold text-green-700 leading-none tracking-tight">{data.ringkasan.poin}</div>
                    <div className="text-[10px] lg:text-sm text-gray-500 font-medium">poin</div>
                  </div>
                  <div className="text-[10px] lg:text-sm text-green-600 font-medium mb-3 lg:mb-6">
                    Setara Rp {data.ringkasan.setara_rp}
                  </div>
                  <div className="text-[9px] lg:text-xs text-gray-500 pt-3 lg:pt-4 border-t border-gray-50 lg:border-gray-100">
                    <span className="hidden lg:inline">Berlaku hingga </span>{data.ringkasan.berlaku_hingga}
                  </div>
                </div>
              </div>

              {/* Level */}
              <div className="bg-white p-4 lg:p-6 rounded-2xl lg:rounded-3xl shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] lg:shadow-sm border border-gray-100 relative overflow-hidden flex flex-col justify-between">
                <div className="text-[11px] lg:text-sm text-gray-900 font-bold mb-3 lg:mb-6 pr-6">Level</div>
                <div className="absolute top-4 lg:top-6 right-4 lg:right-6">
                  <User className="w-4 h-4 lg:w-6 lg:h-6 text-green-600" />
                </div>
                <div>
                  <div className="text-lg lg:text-[28px] font-extrabold text-green-700 leading-none mb-1 lg:mb-2 line-clamp-1 truncate">
                    {data.ringkasan.level}
                  </div>
                  <div className="text-[10px] lg:text-sm text-gray-500 font-medium mb-3 lg:mb-6">
                    {data.ringkasan.info_level}
                  </div>
                  <div className="pt-3 lg:pt-4 border-t border-gray-50 lg:border-gray-100">
                     <div className="text-[9px] lg:text-xs text-gray-500 mb-1 lg:mb-2 font-medium truncate">{data.ringkasan.progress_teks}</div>
                     <div className="w-full bg-gray-100 h-1.5 lg:h-2.5 rounded-full overflow-hidden">
                        <div className="bg-green-600 h-full rounded-full" style={{ width: `${data.ringkasan.progress_level}%` }}></div>
                     </div>
                  </div>
                </div>
              </div>

              {/* Wadah Dikembalikan */}
              <div className="bg-white p-4 lg:p-6 rounded-2xl lg:rounded-3xl shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] lg:shadow-sm border border-gray-100 relative overflow-hidden flex flex-col justify-between">
                <div className="text-[11px] lg:text-sm text-gray-900 font-bold mb-3 lg:mb-6 pr-6">Wadah Dikembalikan</div>
                <div className="absolute top-4 lg:top-6 right-4 lg:right-6">
                  <RefreshCw className="w-4 h-4 lg:w-6 lg:h-6 text-green-600" />
                </div>
                <div>
                  <div className="flex items-baseline gap-1 lg:gap-2 mb-1 lg:mb-2">
                    <div className="text-2xl lg:text-[40px] font-extrabold text-green-700 leading-none tracking-tight">{data.ringkasan.wadah_dikembalikan}</div>
                    <div className="text-[10px] lg:text-sm text-gray-500 font-medium">buah</div>
                  </div>
                  <div className="text-[9px] lg:text-sm text-green-600 font-medium mb-3 lg:mb-6 leading-tight">
                    {data.ringkasan.pesan_wadah}
                  </div>
                  <div className="text-[9px] lg:text-xs text-gray-500 pt-3 lg:pt-4 border-t border-gray-50 lg:border-gray-100">
                    <span className="hidden lg:inline">Terakhir: </span>{data.ringkasan.terakhir_wadah}
                  </div>
                </div>
              </div>

              {/* Progress Reward */}
              <div className="bg-white p-4 lg:p-6 rounded-2xl lg:rounded-3xl shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] lg:shadow-sm border border-gray-100 relative overflow-hidden flex flex-col justify-between">
                <div className="text-[11px] lg:text-sm text-gray-900 font-bold mb-3 lg:mb-6 pr-6">Progress Reward</div>
                <div className="absolute top-4 lg:top-6 right-4 lg:right-6">
                  <Gift className="w-4 h-4 lg:w-6 lg:h-6 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl lg:text-[40px] font-extrabold text-green-700 leading-none tracking-tight mb-2 lg:mb-2">
                    {data.ringkasan.progress_reward}%
                  </div>
                  <div className="w-full bg-gray-100 h-1.5 lg:h-2.5 rounded-full overflow-hidden mb-3 lg:mb-6">
                     <div className="bg-green-600 h-full rounded-full" style={{ width: `${data.ringkasan.progress_reward}%` }}></div>
                  </div>
                  <div className="text-[9px] lg:text-xs text-gray-500 pt-3 lg:pt-4 border-t border-gray-50 lg:border-gray-100 font-medium leading-tight lg:leading-relaxed pr-2">
                    {data.ringkasan.pesan_reward}
                  </div>
                </div>
              </div>

            </div>

            {/* Horizontal Rewards List */}
            <div className="mt-2 lg:mt-0">
              <div className="flex justify-between items-center mb-4 lg:mb-6">
                <h3 className="text-lg lg:text-xl font-extrabold text-gray-900">Reward yang Tersedia</h3>
                <button className="text-green-600 text-xs lg:text-sm font-bold hover:text-green-700 flex items-center gap-0.5 lg:gap-1">
                  Lihat Semua <span className="hidden lg:inline">Reward</span> <ChevronRight className="w-3 h-3 lg:w-4 lg:h-4" />
                </button>
              </div>

              <div className="flex overflow-x-auto gap-3 lg:gap-4 pb-4 hide-scrollbar snap-x -mx-4 px-4 lg:mx-0 lg:px-0">
                {rewards.map((reward, i) => (
                  <div key={reward.id} className="flex-shrink-0 w-[240px] lg:w-[280px] bg-white border border-gray-100 rounded-2xl lg:rounded-3xl p-4 lg:p-5 flex flex-col shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] lg:shadow-sm snap-start">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1 pr-3">
                         <h4 className="font-bold text-gray-900 text-[15px] mb-1 leading-tight">{reward.nama}</h4>
                         <p className="text-xs text-gray-500">{reward.deskripsi}</p>
                      </div>
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 bg-gray-50`}>
                        {reward.ikon}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 lg:pt-4 mt-auto border-t border-gray-50">
                      <span className="font-bold text-green-600 text-xs lg:text-sm border border-green-100 bg-green-50 px-2.5 py-1.5 lg:px-3 rounded-full flex items-center gap-1 lg:gap-1.5">
                        <Star className="w-3 h-3 lg:w-3.5 lg:h-3.5 text-green-600" /> {reward.poin !== "-" ? `${reward.poin} poin` : reward.poin}
                      </span>
                      {reward.poin !== "-" ? (
                        <button className="bg-green-600 text-white text-xs lg:text-sm px-4 lg:px-6 py-1.5 lg:py-2 rounded-full font-bold hover:bg-green-700 transition">Tukar</button>
                      ) : (
                        <button className="border-2 border-gray-100 text-gray-500 text-xs lg:text-sm px-4 lg:px-6 py-1.5 lg:py-2 rounded-full font-bold hover:bg-gray-50 transition">Detail</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6 lg:gap-6 items-stretch mt-2 lg:mt-0">

              {/* History Table */}
              <div className="flex-[3] flex flex-col">
                <div className="flex justify-between items-center mb-4 lg:mb-6">
                  <h3 className="text-lg lg:text-xl font-extrabold text-gray-900">Riwayat Scan & Pesanan</h3>
                  <button className="text-green-600 text-xs lg:text-sm font-bold hover:text-green-700 flex items-center gap-0.5 lg:gap-1">
                    Lihat Semua <ChevronRight className="w-3 h-3 lg:w-4 lg:h-4" />
                  </button>
                </div>

                <div className="bg-white rounded-2xl lg:rounded-[32px] lg:p-6 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] lg:shadow-sm border border-gray-100 overflow-hidden flex-1 p-0">
                  {/* Desktop Table View */}
                  <div className="hidden lg:block overflow-x-auto">
                    <table className="w-full text-left min-w-[600px] border-collapse">
                      <thead>
                        <tr className="text-xs font-semibold text-gray-500 border-b border-gray-100">
                          <th className="pb-4 font-semibold px-2">Menu</th>
                          <th className="pb-4 font-semibold px-2">Tanggal</th>
                          <th className="pb-4 font-semibold px-2">Kalori</th>
                          <th className="pb-4 font-semibold px-2 text-center">Status</th>
                          <th className="pb-4 font-semibold px-2 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {data.riwayat.map((item, i) => (
                          <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                            <td className="py-4 px-2">
                              <div className="flex items-center gap-3">
                                <img src={item.img} alt={item.nama} className="w-12 h-12 rounded-2xl object-cover border border-gray-100" />
                                <div>
                                  <div className="font-bold text-gray-900 text-sm">{item.nama}</div>
                                  <div className="text-xs text-gray-500 mt-0.5">{item.sub_kal}</div>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-2">
                              <div className="text-sm text-gray-900 font-medium">{item.tanggal}</div>
                              <div className="text-xs text-gray-500 mt-0.5">{item.waktu}</div>
                            </td>
                            <td className="py-4 px-2 text-sm text-gray-900 font-medium">{item.kalori}</td>
                            <td className="py-4 px-2 text-center">
                              <span className={`text-xs px-3 py-1 rounded-full font-bold ${
                                item.status === 'Selesai' ? 'text-green-600 bg-green-50 border border-green-100' : 'text-gray-500 bg-gray-50 border border-gray-200'
                              }`}>
                                {item.status}
                              </span>
                            </td>
                            <td className="py-4 px-2 text-right">
                               <button className="text-green-600 text-sm font-semibold flex items-center gap-1 justify-end w-full group-hover:text-green-700">
                                 {item.status === 'Selesai' ? 'Lihat Nutrisi' : 'Lihat Detail'} <ChevronRight className="w-4 h-4 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                               </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile List View */}
                  <div className="block lg:hidden divide-y divide-gray-50">
                    {data.riwayat.map((item, i) => (
                      <div key={item.id} className="p-4 flex items-center gap-3 relative">
                        <img src={item.img} alt={item.nama} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                           <div className="flex justify-between items-start mb-0.5">
                              <h4 className="font-bold text-gray-900 text-sm truncate pr-2">{item.nama}</h4>
                              <span className="text-[10px] text-gray-500 flex-shrink-0">{item.tanggal}<br/>{item.waktu}</span>
                           </div>
                           <div className="flex justify-between items-center">
                              <div className="text-xs text-gray-500 font-medium">{item.kalori}</div>
                              <div className="flex items-center gap-2">
                                <span className={`text-[10px] px-2 py-0.5 rounded pl-0 flex items-center gap-1 font-bold ${
                                  item.status === 'Selesai' ? 'text-green-600' : 'text-gray-400'
                                }`}>
                                  {item.status}
                                </span>
                                <ChevronRight className="w-4 h-4 text-green-600" />
                              </div>
                           </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Pengembalian Wadah Summary / Dampak Positif */}
              <div className="flex-[2] flex flex-col">
                <div className="flex justify-between items-center mb-4 lg:mb-6 mt-4 lg:mt-0">
                  <h3 className="hidden lg:block text-xl font-extrabold text-gray-900">Pengembalian Wadah</h3>
                  <button className="hidden lg:flex text-green-600 text-sm font-bold hover:text-green-700 items-center gap-1">
                    Lihat Semua <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="bg-white rounded-2xl lg:rounded-[32px] p-5 lg:p-8 border border-gray-100 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] lg:shadow-sm flex flex-col flex-1 h-full relative overflow-hidden">

                  {/* Mobile Mobile header title inside card */}
                  <div className="flex lg:hidden justify-between items-center mb-4 pb-4 border-b border-gray-50">
                    <h3 className="text-sm font-extrabold text-gray-900">Pengembalian Wadah / Dampak Positif</h3>
                    <button className="text-green-600 text-[10px] font-bold">Lihat Semua</button>
                  </div>

                  <div className="text-[10px] lg:text-sm font-bold text-gray-800 mb-4 lg:mb-6 bg-green-50/80 px-3 lg:px-4 py-2.5 lg:py-3 rounded-xl lg:rounded-2xl flex items-center justify-center text-center border border-green-100/50">
                    <RefreshCw className="w-3 h-3 lg:w-4 lg:h-4 mr-1.5 text-green-600 hidden lg:block" />
                    Terus kembalikan wadah dan dapatkan poin tambahan!
                  </div>

                  <div className="grid grid-cols-3 gap-2 lg:gap-4 mb-6 lg:mb-8 text-center divide-x divide-gray-50 border-y border-gray-50 py-4 lg:py-0 lg:border-none lg:divide-none">
                    <div className="flex flex-col items-center justify-center pt-1 lg:pt-0">
                       <RefreshCw className="w-5 h-5 lg:w-8 lg:h-8 text-green-600 mb-1 lg:mb-2 hidden lg:block" />
                       <div className="text-[9px] lg:text-[10px] text-gray-500 leading-tight mb-1">Total Dikembalikan</div>
                       <div className="font-extrabold text-green-700 text-lg lg:text-xl leading-none">{data.pengembalian.total} <span className="text-[10px] lg:text-sm font-medium text-gray-500">buah</span></div>
                    </div>
                    <div className="flex flex-col items-center justify-center pt-1 lg:pt-0">
                       <Star className="w-5 h-5 lg:w-8 lg:h-8 text-green-600 mb-1 lg:mb-2 hidden lg:block" />
                       <div className="text-[9px] lg:text-[10px] text-gray-500 leading-tight mb-1">Poin Didapat</div>
                       <div className="font-extrabold text-green-600 text-lg lg:text-xl leading-none flex items-center">{data.pengembalian.poin_didapat} <span className="text-[10px] lg:text-sm font-medium text-green-700 ml-0.5">poin</span></div>
                    </div>
                    <div className="flex flex-col items-center justify-center pt-1 lg:pt-0">
                       <Clock className="w-5 h-5 lg:w-8 lg:h-8 text-gray-400 mb-1 lg:mb-2 hidden lg:block" />
                       <div className="text-[9px] lg:text-[10px] text-gray-500 leading-tight mb-1 px-2">Menunggu verifikasi</div>
                       <div className="font-extrabold text-gray-900 text-lg lg:text-xl leading-none">{data.pengembalian.menunggu} </div>
                    </div>
                  </div>

                  {/* Move button to inside Dampak Positif card for mobile? No, it's above/below based on design. Let's match mobile image. It's usually hidden on mobile list, but present on desktop. Let's keep it here. I'll make it smaller for mobile */}
                  <div className="lg:mb-8 hidden lg:block">
                    <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 lg:py-4 rounded-xl shadow-md transition-colors flex justify-center items-center gap-2">
                      <RefreshCw className="w-4 h-4 lg:w-5 lg:h-5" /> Kembalikan Wadah
                    </button>
                  </div>

                  <div className="mt-auto relative">
                    <h4 className="font-bold text-gray-900 mb-3 lg:mb-4 text-xs lg:text-base">Dampak Positif Anda</h4>
                    <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-3 pb-2 lg:pb-0 hide-scrollbar -mx-5 px-5 lg:mx-0 lg:px-0">

                       <div className="flex-shrink-0 w-[180px] lg:w-auto flex lg:flex items-center lg:items-center flex-col lg:flex-row gap-2 lg:gap-4 bg-gray-50/80 lg:bg-gray-50 rounded-2xl p-3 lg:p-4 border border-gray-100/50 lg:border-gray-100 text-center lg:text-left">
                          <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0 border border-gray-100 shadow-[0_1px_3px_0_rgba(0,0,0,0.05)]">
                            <span className="text-sm lg:text-xl">🧴</span>
                          </div>
                          <div>
                            <div className="font-extrabold text-gray-900 text-sm lg:text-base">{data.pengembalian.dampak.plastik}</div>
                            <div className="text-[9px] lg:text-xs text-gray-500 leading-tight lg:leading-normal">Plastik diminimalkan<br className="lg:hidden"/> dari lingkungan</div>
                          </div>
                       </div>

                       <div className="flex-shrink-0 w-[180px] lg:w-auto flex lg:flex items-center lg:items-center flex-col lg:flex-row gap-2 lg:gap-4 bg-gray-50/80 lg:bg-gray-50 rounded-2xl p-3 lg:p-4 border border-gray-100/50 lg:border-gray-100 text-center lg:text-left">
                          <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0 border border-gray-100 shadow-[0_1px_3px_0_rgba(0,0,0,0.05)]">
                            <Leaf className="w-4 h-4 lg:w-5 lg:h-5 text-green-600" />
                          </div>
                          <div>
                            <div className="font-extrabold text-gray-900 text-sm lg:text-base">{data.pengembalian.dampak.emisi}</div>
                            <div className="text-[9px] lg:text-xs text-gray-500 leading-tight lg:leading-normal">Emisi karbon<br className="lg:hidden"/> berkurang</div>
                          </div>
                       </div>

                       <div className="flex-shrink-0 w-[180px] lg:w-auto flex lg:flex items-center lg:items-center flex-col lg:flex-row gap-2 lg:gap-4 bg-gray-50/80 lg:bg-gray-50 rounded-2xl p-3 lg:p-4 border border-gray-100/50 lg:border-gray-100 text-center lg:text-left">
                          <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0 border border-gray-100 shadow-[0_1px_3px_0_rgba(0,0,0,0.05)]">
                            <span className="text-sm lg:text-xl">🌍</span>
                          </div>
                          <div>
                            <div className="font-extrabold text-gray-900 text-sm lg:text-base">{data.pengembalian.dampak.hari} hari</div>
                            <div className="text-[9px] lg:text-xs text-gray-500 leading-tight lg:leading-normal">Bumi lebih sehat<br className="lg:hidden"/> berkat Anda</div>
                          </div>
                       </div>

                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
