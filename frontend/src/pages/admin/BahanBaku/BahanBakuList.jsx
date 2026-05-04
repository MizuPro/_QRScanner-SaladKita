import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import { bahanBakuService } from '../../../services/bahanBakuService';

const BahanBakuList = () => {
  const [bahanBaku, setBahanBaku] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, [search]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await bahanBakuService.getAll({ search });
      if (res.success) {
        setBahanBaku(res.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal memuat data');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus bahan baku ini?')) {
      try {
        await bahanBakuService.delete(id);
        fetchData();
      } catch (err) {
        alert(err.response?.data?.message || 'Gagal menghapus');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Manajemen Bahan Baku</h1>
        <a href="/admin/bahan/tambah" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus size={20} /> Tambah Bahan
        </a>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Cari bahan..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none w-64"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 text-center text-gray-500">Memuat data...</div>
          ) : error ? (
            <div className="p-8 text-center text-red-500">{error}</div>
          ) : bahanBaku.length === 0 ? (
            <div className="p-8 text-center text-gray-500">Belum ada data bahan baku</div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-600 text-sm">
                  <th className="p-4 border-b font-medium">Nama Bahan</th>
                  <th className="p-4 border-b font-medium">Kategori</th>
                  <th className="p-4 border-b font-medium">Satuan</th>
                  <th className="p-4 border-b font-medium">Kalori / Satuan</th>
                  <th className="p-4 border-b font-medium text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {bahanBaku.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/50">
                    <td className="p-4 font-medium text-gray-800">{item.nama_bahan}</td>
                    <td className="p-4 text-gray-600">
                      <span className="px-2 py-1 bg-gray-100 rounded-full text-xs">{item.kategori_bahan || '-'}</span>
                    </td>
                    <td className="p-4 text-gray-600">{item.satuan}</td>
                    <td className="p-4 text-gray-600">{item.kalori_per_satuan} kcal</td>
                    <td className="p-4 text-right flex justify-end gap-2">
                      <a href={`/admin/bahan/edit/${item.id}`} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit2 size={18} />
                      </a>
                      <button onClick={() => handleDelete(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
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

export default BahanBakuList;
