import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Utensils, QrCode, Star, User, ShoppingBag, Menu as MenuIcon, Leaf, Mail, Camera, Phone, MapPin, ExternalLink, Globe } from 'lucide-react';

const PublicLayout = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* --- DESKTOP NAVBAR --- */}
      <nav className="hidden lg:block bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-green-600 font-bold text-2xl tracking-tight">
            <Leaf size={32} className="fill-green-600" />
            <span>Salad Kita</span>
          </Link>
          
          <div className="flex items-center gap-8 text-sm font-medium text-gray-600">
            <Link to="/" className={`${currentPath === '/' ? 'text-green-600' : 'hover:text-green-600'} transition-colors`}>Beranda</Link>
            <Link to="#" className="hover:text-green-600 transition-colors">Menu</Link>
            <Link to="/scan" className={`${currentPath === '/scan' ? 'text-green-600' : 'hover:text-green-600'} transition-colors`}>Scan QR</Link>
            <Link to="#" className="hover:text-green-600 transition-colors">Edukasi</Link>
            <Link to="#" className="hover:text-green-600 transition-colors">Loyalty</Link>
            <Link to="#" className="hover:text-green-600 transition-colors">Tentang</Link>
          </div>

          <div className="flex items-center gap-4">
             <button className="flex items-center gap-2 border border-green-600 text-green-600 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-green-50 transition-all">
                <User size={18} />
                Masuk / Daftar
             </button>
             <button className="relative p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors">
                <ShoppingBag size={22} className="text-gray-700" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white shadow-sm">0</span>
             </button>
          </div>
        </div>
      </nav>

      {/* --- MAIN CONTAINER --- */}
      <div className="flex justify-center">
        {/* Container: constrained on mobile, full width on desktop */}
        <div className="w-full max-w-md lg:max-w-7xl bg-white min-h-screen shadow-2xl lg:shadow-none relative overflow-x-hidden flex flex-col">
          
          {/* Main Content Area */}
          <div className="flex-1 pb-24 lg:pb-0">
            <Outlet />
          </div>

          {/* --- DESKTOP FOOTER --- */}
          <footer className="hidden lg:block bg-white border-t border-gray-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-4 gap-12 mb-12">
                {/* Brand Column */}
                <div className="col-span-1">
                   <Link to="/" className="flex items-center gap-2 text-green-600 font-bold text-2xl tracking-tight mb-6">
                    <Leaf size={32} className="fill-green-600" />
                    <span>Salad Kita</span>
                  </Link>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Makan sehat jadi lebih mudah. Nutrisi transparan, kamu lebih tenang.
                  </p>
                </div>

                {/* Navigation Column */}
                <div>
                  <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-wider">Navigasi</h4>
                  <ul className="space-y-4 text-sm text-gray-500">
                    <li><Link to="#" className="hover:text-green-600 transition-colors">Menu</Link></li>
                    <li><Link to="/scan" className="hover:text-green-600 transition-colors">Scan QR</Link></li>
                    <li><Link to="#" className="hover:text-green-600 transition-colors">Edukasi</Link></li>
                    <li><Link to="#" className="hover:text-green-600 transition-colors">Loyalty</Link></li>
                    <li><Link to="#" className="hover:text-green-600 transition-colors">Tentang</Link></li>
                    <li><Link to="#" className="hover:text-green-600 transition-colors">Karir</Link></li>
                  </ul>
                </div>

                {/* Contact Column */}
                <div>
                  <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-wider">Hubungi Kami</h4>
                  <ul className="space-y-4 text-sm text-gray-500">
                    <li className="flex items-center gap-3">
                      <Mail size={16} className="text-green-600" />
                      <span>hello@saladkita.id</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Camera size={16} className="text-green-600" />
                      <span>@saladkita.id</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Phone size={16} className="text-green-600" />
                      <span>0812-3456-7890</span>
                    </li>
                  </ul>
                </div>

                {/* Newsletter Column */}
                <div>
                  <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-wider">Dapatkan Update Sehat!</h4>
                  <p className="text-gray-500 text-xs mb-4 leading-relaxed">Berlangganan untuk tips sehat, promo, dan info terbaru dari Salad Kita.</p>
                  <div className="flex gap-2">
                    <input type="email" placeholder="Masukkan email kamu" className="flex-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-xs outline-none focus:ring-1 focus:ring-green-500 transition-all" />
                    <button className="bg-green-600 p-2 rounded-xl text-white hover:bg-green-700 transition-colors">
                      <Leaf size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Copyright */}
              <div className="pt-8 border-t border-gray-50 flex justify-between items-center text-xs text-gray-400">
                 <p>© 2024 Salad Kita. All rights reserved.</p>
                 <div className="flex gap-6">
                    <Link to="#" className="hover:text-green-600">Kebijakan Privasi</Link>
                    <Link to="#" className="hover:text-green-600">Syarat & Ketentuan</Link>
                 </div>
              </div>
            </div>
          </footer>

          {/* --- MOBILE BOTTOM NAVIGATION --- */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 flex justify-center z-50 pointer-events-none">
            <div className="w-full max-w-md bg-white border-t border-gray-100 rounded-t-3xl px-6 py-2 pb-6 pointer-events-auto">
              <div className="flex justify-between items-center relative">
                
                {/* Beranda */}
                <Link to="/" className={`flex flex-col items-center gap-1 ${currentPath === '/' ? 'text-green-600' : 'text-gray-400'}`}>
                  <Home size={24} strokeWidth={currentPath === '/' ? 2.5 : 2} />
                  <span className="text-[10px] font-medium">Beranda</span>
                </Link>

                {/* Menu */}
                <Link to="#" className="flex flex-col items-center gap-1 text-gray-400">
                  <Utensils size={24} />
                  <span className="text-[10px] font-medium">Menu</span>
                </Link>

                {/* Floating Scan Button Placeholder to maintain spacing */}
                <div className="w-16"></div>

                {/* Loyalty */}
                <Link to="#" className="flex flex-col items-center gap-1 text-gray-400">
                  <Star size={24} />
                  <span className="text-[10px] font-medium">Loyalty</span>
                </Link>

                {/* Akun */}
                <Link to="#" className="flex flex-col items-center gap-1 text-gray-400">
                  <User size={24} />
                  <span className="text-[10px] font-medium">Akun</span>
                </Link>

                {/* Absolute Floating Scan Button */}
                <Link 
                  to="/scan" 
                  className="absolute left-1/2 -translate-x-1/2 -top-8 w-16 h-16 bg-green-600 rounded-full flex items-center justify-center shadow-lg shadow-green-600/30 text-white hover:bg-green-700 transition-colors border-4 border-white"
                >
                  <QrCode size={28} />
                </Link>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicLayout;
