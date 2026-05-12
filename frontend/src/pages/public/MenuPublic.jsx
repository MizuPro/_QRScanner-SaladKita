import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Leaf, ChevronRight, Utensils } from 'lucide-react';
import api from '../../services/api';

const getBackendAssetUrl = (path) => {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
  if (/^https?:\/\//i.test(apiUrl)) {
    return `${new URL(apiUrl).origin}${path}`;
  }

  return `http://localhost:3000${path}`;
};

export default function MenuPublic() {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        setLoading(true);
        const res = await api.get('/menu');
        if (res.data?.success) {
          setMenus(res.data.data.filter((menu) => menu.status_menu === 'AKTIF' || menu.status === 'Aktif'));
        }
      } catch (error) {
        console.error('Failed to fetch menus:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenus();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-32 lg:pb-16">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header & Banner Buat Custom Bowl */}
        <div className="mb-10 text-center space-y-4">
          <h1 className="text-3xl font-bold text-gray-900">Menu Salad Kita</h1>
          <p className="text-gray-500">Pilih dari menu signature kami atau buat salad persis seperti yang kamu mau.</p>
        </div>

        <div className="bg-green-600 rounded-2xl p-6 lg:p-10 text-white mb-12 shadow-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="z-10 text-center md:text-left">
            <h2 className="text-2xl font-bold mb-2">Ingin Buat Kombinasi Sendiri?</h2>
            <p className="text-green-100 max-w-md">Kustomisasi basemu, protein, sayuran, dan dressing sesuai selera dan kebutuhan nutrisimu dengan fitur Custom Bowl Builder.</p>
          </div>
          <Link to="/menu/buat-bowl" className="z-10 bg-white text-green-600 px-8 py-3 rounded-full font-bold whitespace-nowrap hover:bg-green-50 transition-colors shadow-sm flex items-center gap-2">
            Mulai Buat Bowl <ChevronRight className="w-5 h-5" />
          </Link>
          {/* Decals background */}
          <Leaf className="absolute -bottom-10 -right-10 w-48 h-48 text-green-500 opacity-30 rotate-45" />
          <Utensils className="absolute -top-10 -left-10 w-40 h-40 text-green-500 opacity-20 -rotate-12" />
        </div>

        {/* Menu Grid */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Menu Signature</h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="animate-pulse bg-white rounded-2xl shadow-sm border border-gray-100 h-80"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menus.length > 0 ? (
              menus.map((menu) => (
                <div key={menu.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-shadow flex flex-col">
                  {menu.foto_produk || menu.foto_menu ? (
                    <img
                      src={getBackendAssetUrl(menu.foto_produk || menu.foto_menu)}
                      alt={menu.nama_menu}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/400x300?text=No+Image';
                      }}
                    />
                  ) : (
                    <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
                      <Leaf className="text-gray-300 w-12 h-12" />
                    </div>
                  )}

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg text-gray-900">{menu.nama_menu}</h3>
                      <span className="text-orange-600 font-bold px-2 py-1 bg-orange-50 rounded text-sm whitespace-nowrap">
                        Rp {menu.harga?.toLocaleString('id-ID')}
                      </span>
                    </div>

                    <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-1">{menu.deskripsi}</p>

                    <div className="flex items-center gap-2 mb-4 text-xs text-gray-500 flex-wrap">
                      <span className="bg-gray-100 px-2 py-1 rounded-full">{Math.round(menu.kalori_total || 0)} Kalori</span>
                      {menu.kategori && <span className="bg-gray-100 px-2 py-1 rounded-full">{menu.kategori}</span>}
                    </div>

                    <button className="w-full py-2.5 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 mt-auto">
                      <Plus className="w-4 h-4" /> Tambah
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-16 text-center bg-white border border-gray-100 rounded-2xl">
                <Utensils className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                <h3 className="text-lg font-medium text-gray-900">Belum ada menu aktif</h3>
                <p className="text-gray-500 mt-1">Nantikan kreasi menu lezat dari Salad Kita.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
