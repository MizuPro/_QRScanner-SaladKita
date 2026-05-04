import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { batchService } from '../../../services/batchService';
import { menuService } from '../../../services/menuService';

const BatchForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    id_menu: '',
    jumlah_produk: '',
    pic_produksi: ''
  });
  
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch active menus for dropdown
    const fetchMenus = async () => {
      try {
        const res = await menuService.getAll({ status: 'AKTIF' });
        if (res.success) {
          setMenus(res.data);
        }
      } catch (err) {
        console.error("Gagal memuat daftar menu");
      }
    };
    fetchMenus();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await batchService.create(formData);
      if (res.success) {
        // Redirect to detail page so they can generate QR immediately
        navigate(`/admin/batch/${res.data.id}`);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Terjadi kesalahan saat membuat batch');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/admin/batch" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft size={24} className="text-gray-600" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Buat Batch Produksi Baru</h1>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm border border-red-100">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 space-y-6">
          <div className="space-y-4">
            
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Pilih Menu *</label>
              <select 
                name="id_menu" 
                value={formData.id_menu} 
                onChange={handleChange} 
                required
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              >
                <option value="">-- Pilih Menu yang Diproduksi --</option>
                {menus.map(menu => (
                  <option key={menu.id} value={menu.id}>{menu.nama_menu}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Jumlah Produk / Porsi *</label>
              <input 
                type="number" 
                name="jumlah_produk" 
                value={formData.jumlah_produk} 
                onChange={handleChange} 
                min="1"
                required
                placeholder="Contoh: 50"
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              />
              <p className="text-xs text-gray-500">Berapa banyak porsi yang diproduksi dalam batch ini?</p>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">PIC Produksi (Opsional)</label>
              <input 
                type="text" 
                name="pic_produksi" 
                value={formData.pic_produksi} 
                onChange={handleChange} 
                placeholder="Nama penanggung jawab (contoh: Chef Budi)"
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>

          </div>
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
          <Link to="/admin/batch" className="px-6 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-100 font-medium transition-colors">
            Batal
          </Link>
          <button type="submit" disabled={loading} className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center gap-2 font-medium transition-colors disabled:opacity-50">
            <Save size={20} />
            {loading ? 'Menyimpan...' : 'Buat Batch'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BatchForm;
