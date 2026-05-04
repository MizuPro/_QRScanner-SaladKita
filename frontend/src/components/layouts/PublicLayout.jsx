import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Utensils, QrCode, Star, User, ShoppingBag, Menu as MenuIcon, Leaf, Mail, Camera, Phone, MapPin, ExternalLink, Globe } from 'lucide-react';

const PublicLayout = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      {/* --- DESKTOP NAVBAR --- */}
      <nav className="hidden lg:flex bg-white border-b border-gray-100 sticky top-0 z-50 h-20 items-center">
        <div className="max-w-7xl mx-auto px-6 w-full flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-green-600 font-bold text-2xl tracking-tight">
            <Leaf size={28} className="fill-green-600" />
            <span>Salad Kita</span>
          </Link>
          
          <div className="flex items-center gap-8 text-sm font-semibold text-gray-700">
            <Link to="/" className={`${currentPath === '/' ? 'text-green-600 border-b-2 border-green-600' : 'hover:text-green-600'} pb-1 transition-colors`}>Beranda</Link>
            <Link to="/menu" className={`${currentPath === '/menu' ? 'text-green-600 border-b-2 border-green-600' : 'hover:text-green-600'} pb-1 transition-colors`}>Menu</Link>
            <Link to="/scan" className={`${currentPath === '/scan' ? 'text-green-600 border-b-2 border-green-600' : 'hover:text-green-600'} pb-1 transition-colors`}>Scan QR</Link>
            <Link to="/edukasi" className={`${currentPath === '/edukasi' ? 'text-green-600 border-b-2 border-green-600' : 'hover:text-green-600'} pb-1 transition-colors`}>Edukasi</Link>
            <Link to="/loyalty" className={`${currentPath === '/loyalty' ? 'text-green-600 border-b-2 border-green-600' : 'hover:text-green-600'} pb-1 transition-colors`}>Loyalty</Link>
            <Link to="/tentang" className={`${currentPath === '/tentang' ? 'text-green-600 border-b-2 border-green-600' : 'hover:text-green-600'} pb-1 transition-colors`}>Tentang</Link>
          </div>

          <div className="flex items-center gap-4">
             <button className="flex items-center gap-2 border border-green-600 text-green-600 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-green-50 transition-all">
                <User size={18} />
                Masuk / Daftar
             </button>
             <button className="relative p-2 bg-white rounded-full hover:bg-gray-50 transition-colors">
                <ShoppingBag size={24} className="text-gray-800" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 text-white text-[11px] font-bold flex items-center justify-center rounded-full border-2 border-white shadow-sm">0</span>
             </button>
          </div>
        </div>
      </nav>

      {/* --- MOBILE HEADER (Sticky) --- */}
      <div className="lg:hidden flex justify-between items-center px-6 py-4 sticky top-0 bg-white/90 backdrop-blur-md z-40 border-b border-gray-100">
        <button className="text-gray-800 p-2 -ml-2" onClick={() => setIsMobileMenuOpen(true)}>
          <MenuIcon size={24} />
        </button>
        <Link to="/" className="flex items-center gap-2 text-green-600 font-bold text-xl tracking-tight">
          <Leaf size={24} className="fill-green-600" />
          <span>Salad Kita</span>
        </Link>
        <button className="relative text-gray-800 p-2 -mr-2">
          <ShoppingBag size={24} />
          <span className="absolute top-1 right-1 w-4 h-4 bg-green-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">0</span>
        </button>
      </div>

      {/* --- MOBILE MENU DRAWER OVERLAY --- */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="absolute top-0 left-0 bottom-0 w-3/4 max-w-sm bg-white shadow-2xl p-8 flex flex-col transform transition-transform duration-300">
            <div className="flex justify-between items-center mb-10">
              <Link to="/" className="flex items-center gap-2 text-green-600 font-bold text-xl tracking-tight" onClick={() => setIsMobileMenuOpen(false)}>
                <Leaf size={24} className="fill-green-600" />
                <span>Salad Kita</span>
              </Link>
              <button className="text-gray-400" onClick={() => setIsMobileMenuOpen(false)}>
                <ExternalLink size={20} className="rotate-45" /> {/* Close icon substitute or just use X */}
              </button>
            </div>
            
            <nav className="flex flex-col gap-6 text-lg font-bold text-gray-800">
              <Link to="/edukasi" onClick={() => setIsMobileMenuOpen(false)} className={currentPath === '/edukasi' ? 'text-green-600' : ''}>Edukasi</Link>
              <Link to="/tentang" onClick={() => setIsMobileMenuOpen(false)} className={currentPath === '/tentang' ? 'text-green-600' : ''}>Tentang</Link>
              <Link to="#" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 font-medium text-base">FAQ</Link>
              <Link to="#" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 font-medium text-base">Hubungi Kami</Link>
            </nav>

            <div className="mt-auto pt-8 border-t border-gray-100">
              <button className="w-full bg-green-600 text-white py-4 rounded-xl font-bold mb-4">Masuk / Daftar</button>
              <p className="text-center text-gray-400 text-xs">© 2024 Salad Kita</p>
            </div>
          </div>
        </div>
      )}

      {/* --- MAIN CONTAINER --- */}
      <div className="flex justify-center">
        <div className="w-full max-w-md lg:max-w-none bg-white min-h-screen relative overflow-x-hidden flex flex-col">
          
          {/* Main Content Area */}
          <div className="flex-1 pb-24 lg:pb-0">
            <Outlet />
          </div>

          {/* --- DESKTOP FOOTER --- */}
          <footer className="hidden lg:block bg-white border-t border-gray-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-5 gap-8 mb-12">
                {/* Brand Column */}
                <div className="col-span-1">
                   <Link to="/" className="flex items-center gap-2 text-green-600 font-bold text-xl tracking-tight mb-4">
                    <Leaf size={24} className="fill-green-600" />
                    <span>Salad Kita</span>
                  </Link>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6 pr-4">
                    Makan sehat untuk hidup tenang.<br/>Nutrisi transparan, masa depan terjaga.
                  </p>
                </div>

                {/* Navigasi */}
                <div>
                  <h4 className="font-bold text-gray-900 mb-6 text-sm">Navigasi</h4>
                  <ul className="space-y-3 text-sm text-gray-500 font-medium">
                    <li><Link to="/" className="hover:text-green-600 transition-colors">Beranda</Link></li>
                    <li><Link to="/menu" className="hover:text-green-600 transition-colors">Menu</Link></li>
                    <li><Link to="/scan" className="hover:text-green-600 transition-colors">Scan QR</Link></li>
                    <li><Link to="/edukasi" className="hover:text-green-600 transition-colors">Edukasi</Link></li>
                    <li><Link to="/loyalty" className="hover:text-green-600 transition-colors">Loyalty</Link></li>
                    <li><Link to="/tentang" className="hover:text-green-600 transition-colors">Tentang</Link></li>
                  </ul>
                </div>

                {/* Hubungi Kami */}
                <div>
                  <h4 className="font-bold text-gray-900 mb-6 text-sm">Hubungi Kami</h4>
                  <ul className="space-y-4 text-sm text-gray-500 font-medium">
                    <li className="flex items-center gap-3">
                      <Mail size={18} className="text-green-600" />
                      <span>hello@saladkita.id</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Camera size={18} className="text-green-600" />
                      <span>@saladkita.id</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Phone size={18} className="text-green-600" />
                      <span>0812-3456-7890</span>
                    </li>
                  </ul>
                </div>

                {/* Layanan */}
                <div>
                  <h4 className="font-bold text-gray-900 mb-6 text-sm">Layanan</h4>
                  <ul className="space-y-3 text-sm text-gray-500 font-medium">
                    <li><Link to="#" className="hover:text-green-600 transition-colors">Syarat & Ketentuan</Link></li>
                    <li><Link to="#" className="hover:text-green-600 transition-colors">Kebijakan Privasi</Link></li>
                    <li><Link to="#" className="hover:text-green-600 transition-colors">FAQ</Link></li>
                  </ul>
                </div>

                {/* Download */}
                <div>
                  <h4 className="font-bold text-gray-900 mb-6 text-sm">Salad Kita</h4>
                  <p className="text-gray-500 text-sm mb-4">Tersedia di</p>
                  <div className="flex flex-col gap-3">
                    <button className="bg-black text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-gray-800 transition-colors w-max">
                      <div className="w-5 h-5 flex items-center justify-center bg-white rounded-full text-black"><Leaf size={12}/></div>
                      <div className="text-left">
                        <div className="text-[10px] leading-tight text-gray-300">Download on the</div>
                        <div className="font-bold text-sm leading-tight">App Store</div>
                      </div>
                    </button>
                    <button className="bg-black text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-gray-800 transition-colors w-max">
                      <div className="w-5 h-5 flex items-center justify-center bg-white rounded-full text-black"><Leaf size={12}/></div>
                      <div className="text-left">
                         <div className="text-[10px] leading-tight text-gray-300">GET IT ON</div>
                         <div className="font-bold text-sm leading-tight">Google Play</div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Copyright */}
              <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-sm font-medium text-gray-500">
                 <p>© 2024 Salad Kita. All rights reserved.</p>
              </div>
            </div>
          </footer>

          {/* --- MOBILE BOTTOM NAVIGATION --- */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 flex justify-center z-50 pointer-events-none">
            <div className="w-full bg-white border-t border-gray-100 px-6 py-2 pb-6 pointer-events-auto">
              <div className="flex justify-between items-end relative">
                
                {/* Beranda */}
                <Link to="/" className={`flex flex-col items-center gap-1.5 w-16 ${currentPath === '/' ? 'text-green-600' : 'text-gray-400'}`}>
                  <Home size={24} strokeWidth={currentPath === '/' ? 2.5 : 2} />
                  <span className="text-[10px] font-semibold">Beranda</span>
                </Link>

                {/* Menu */}
                <Link to="/menu" className={`flex flex-col items-center gap-1.5 w-16 ${currentPath === '/menu' ? 'text-green-600' : 'text-gray-400'}`}>
                  <Utensils size={24} strokeWidth={currentPath === '/menu' ? 2.5 : 2} />
                  <span className="text-[10px] font-semibold">Menu</span>
                </Link>

                {/* Scan QR (Floating) */}
                <div className="w-16 flex flex-col items-center relative">
                  <Link 
                    to="/scan" 
                    className="absolute bottom-6 w-16 h-16 bg-green-600 rounded-full flex items-center justify-center shadow-lg text-white hover:bg-green-700 transition-colors border-4 border-white"
                  >
                    <QrCode size={28} />
                  </Link>
                  <span className={`text-[10px] font-semibold absolute -bottom-1 ${currentPath === '/scan' ? 'text-green-600' : 'text-gray-400'}`}>Scan QR</span>
                </div>

                {/* Loyalty */}
                <Link to="/loyalty" className={`flex flex-col items-center gap-1.5 w-16 ${currentPath === '/loyalty' ? 'text-green-600' : 'text-gray-400'}`}>
                  <Star size={24} strokeWidth={currentPath === '/loyalty' ? 2.5 : 2} />
                  <span className="text-[10px] font-semibold">Loyalty</span>
                </Link>

                {/* Akun */}
                <Link to="/akun" className={`flex flex-col items-center gap-1.5 w-16 ${currentPath === '/akun' ? 'text-green-600' : 'text-gray-400'}`}>
                  <User size={24} strokeWidth={currentPath === '/akun' ? 2.5 : 2} />
                  <span className="text-[10px] font-semibold">Akun</span>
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

