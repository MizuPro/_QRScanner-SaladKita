/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Leaf, Plus, Utensils } from 'lucide-react';
import { menuService } from '../../services/menuService';

const apiBaseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || '';

const getMenuImageUrl = (menu) => {
  if (!menu?.foto_produk) return '';
  if (menu.foto_produk.startsWith('http')) return menu.foto_produk;
  return `${apiBaseUrl}${menu.foto_produk}`;
};

const formatPrice = (value) => `Rp ${Number(value || 0).toLocaleString('id-ID')}`;

const MenuImage = ({ menu }) => {
  const [imageError, setImageError] = useState(false);
  const imageUrl = getMenuImageUrl(menu);

  if (!imageUrl || imageError) {
    return (
      <div className="flex h-48 w-full items-center justify-center bg-green-50">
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
      className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
      onError={() => setImageError(true)}
    />
  );
};

export default function MenuPublic() {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMenus = async () => {
    try {
      setLoading(true);
      const res = await menuService.getAll({ status: 'AKTIF', limit: 100 });
      if (res.success) {
        setMenus(res.data || []);
      }
    } catch (error) {
      console.error('Failed to fetch menus:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenus();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-32 lg:pb-16">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-10 space-y-4 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Menu Salad Kita</h1>
          <p className="text-gray-500">Pilih dari menu signature kami atau buat salad persis seperti yang kamu mau.</p>
        </div>

        <div className="relative mb-12 flex flex-col items-center justify-between gap-6 overflow-hidden rounded-2xl bg-green-600 p-6 text-white shadow-lg md:flex-row lg:p-10">
          <div className="z-10 text-center md:text-left">
            <h2 className="mb-2 text-2xl font-bold">Ingin Buat Kombinasi Sendiri?</h2>
            <p className="max-w-md text-green-100">Kustomisasi basemu, protein, sayuran, dan dressing sesuai selera dan kebutuhan nutrisimu dengan fitur Custom Bowl Builder.</p>
          </div>
          <Link to="/menu/buat-bowl" className="z-10 flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-8 py-3 font-bold text-green-600 shadow-sm transition-colors hover:bg-green-50">
            Mulai Buat Bowl <ChevronRight className="h-5 w-5" />
          </Link>
          <Leaf className="absolute -bottom-10 -right-10 h-48 w-48 rotate-45 text-green-500 opacity-30" />
          <Utensils className="absolute -left-10 -top-10 h-40 w-40 -rotate-12 text-green-500 opacity-20" />
        </div>

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Menu Signature</h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="h-80 animate-pulse rounded-2xl border border-gray-100 bg-white shadow-sm" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {menus.length > 0 ? (
              menus.map((menu) => {
                const nutrition = menu.total_nutrisi || {};

                return (
                  <div key={menu.id} className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md">
                    <MenuImage menu={menu} />

                    <div className="flex flex-1 flex-col p-5">
                      <div className="mb-2 flex items-start justify-between gap-3">
                        <h3 className="text-lg font-bold text-gray-900">{menu.nama_menu}</h3>
                        <span className="whitespace-nowrap rounded bg-orange-50 px-2 py-1 text-sm font-bold text-orange-600">
                          {formatPrice(menu.harga)}
                        </span>
                      </div>

                      <p className="mb-4 line-clamp-2 flex-1 text-sm text-gray-500">{menu.deskripsi}</p>

                      <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                        <span className="rounded-full bg-gray-100 px-2 py-1">{Math.round(nutrition.kalori || 0)} Kalori</span>
                        <span className="rounded-full bg-gray-100 px-2 py-1">{Math.round(nutrition.protein || 0)}g Protein</span>
                        {menu.kategori && <span className="rounded-full bg-gray-100 px-2 py-1">{menu.kategori}</span>}
                      </div>

                      <button className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 py-2.5 font-medium text-white transition-colors hover:bg-gray-800">
                        <Plus className="h-4 w-4" /> Tambah
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full rounded-2xl border border-gray-100 bg-white py-16 text-center">
                <Utensils className="mx-auto mb-3 h-12 w-12 text-gray-300" />
                <h3 className="text-lg font-medium text-gray-900">Belum ada menu aktif</h3>
                <p className="mt-1 text-gray-500">Menu akan muncul otomatis setelah admin mengaktifkan data menu di dashboard.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
