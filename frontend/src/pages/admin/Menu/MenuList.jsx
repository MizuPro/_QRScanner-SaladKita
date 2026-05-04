import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, FileText } from 'lucide-react';
import { menuService } from '../../../services/menuService';

const MenuList = () => {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchData();
  }, [search]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await menuService.getAll({ search });
      if (res.success) {
        setMenus(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus menu ini?')) {
      try {
        await menuService.delete(id);
        fetchData();
      } catch (err) {
        alert(err.response?.data?.message || 'Gagal menghapus');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Manajemen Menu</h1>
        <a href="/admin/menu/tambah" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus size={20} /> Tambah Menu
        </a>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Cari menu..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none w-64"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 text-center text-gray-500">Memuat data...</div>
          ) : menus.length === 0 ? (
            <div className="p-8 text-center text-gray-500">Belum ada data menu</div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-600 text-sm">
                  <th className="p-4 border-b font-medium w-16">Foto</th>
                  <th className="p-4 border-b font-medium">Nama Menu</th>
                  <th className="p-4 border-b font-medium">Kategori</th>
                  <th className="p-4 border-b font-medium">Harga</th>
                  <th className="p-4 border-b font-medium">Status</th>
                  <th className="p-4 border-b font-medium">Kalori</th>
                  <th className="p-4 border-b font-medium text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {menus.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/50">
                    <td className="p-4">
                      {item.foto_produk ? (
                        <img src={`${import.meta.env.VITE_API_URL.replace('/api', '')}${item.foto_produk}`} alt={item.nama_menu} className="w-12 h-12 object-cover rounded-lg bg-gray-100" />
                      ) : (
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                          No Img
                        </div>
                      )}
                    </td>
                    <td className="p-4 font-medium text-gray-800">{item.nama_menu}</td>
                    <td className="p-4 text-gray-600">
                      <span className="px-2 py-1 bg-gray-100 rounded-full text-xs">{item.kategori || '-'}</span>
                    </td>
                    <td className="p-4 text-gray-600">Rp {item.harga.toLocaleString('id-ID')}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${item.status_menu === 'AKTIF' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {item.status_menu}
                      </span>
                    </td>
                    <td className="p-4 text-gray-600">{Math.round(item.total_nutrisi?.kalori || 0)} kcal</td>
                    <td className="p-4 text-right flex justify-end gap-2">
                      <a href={`/admin/menu/detail/${item.id}`} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" title="Kelola Komposisi">
                        <FileText size={18} />
                      </a>
                      <a href={`/admin/menu/edit/${item.id}`} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Edit Menu">
                        <Edit2 size={18} />
                      </a>
                      <button onClick={() => handleDelete(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Hapus">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuList;
