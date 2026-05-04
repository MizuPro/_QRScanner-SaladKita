import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { bahanBakuService } from '../../../services/bahanBakuService';

const BahanBakuForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    nama_bahan: '',
    kategori_bahan: '',
    satuan: 'gram',
    kalori_per_satuan: 0,
    protein_per_satuan: 0,
    karbohidrat_per_satuan: 0,
    lemak_per_satuan: 0,
    serat_per_satuan: 0,
    gula_per_satuan: 0,
    sodium_per_satuan: 0,
    alergen: '',
    sumber_bahan: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEdit) {
      const fetchDetail = async () => {
        try {
          const res = await bahanBakuService.getById(id);
          if (res.success) {
            setFormData(res.data);
          }
        } catch (err) {
          setError('Gagal mengambil data bahan baku');
        }
      };
      fetchDetail();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (isEdit) {
        await bahanBakuService.update(id, formData);
      } else {
        await bahanBakuService.create(formData);
      }
      navigate('/admin/bahan');
    } catch (err) {
      setError(err.response?.data?.message || 'Terjadi kesalahan saat menyimpan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate('/admin/bahan')} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft size={24} className="text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">
          {isEdit ? 'Edit Bahan Baku' : 'Tambah Bahan Baku Baru'}
        </h1>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm border border-red-100">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Nama Bahan *</label>
              <input 
                type="text" 
                name="nama_bahan" 
                value={formData.nama_bahan} 
                onChange={handleChange} 
                required
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Kategori</label>
              <select 
                name="kategori_bahan" 
                value={formData.kategori_bahan || ''} 
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
              >
                <option value="">Pilih Kategori</option>
                <option value="Sayuran">Sayuran</option>
                <option value="Protein">Protein</option>
                <option value="Karbohidrat">Karbohidrat</option>
                <option value="Saus">Saus / Dressing</option>
                <option value="Topping">Topping</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Satuan Dasar *</label>
              <select 
                name="satuan" 
                value={formData.satuan} 
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
              >
                <option value="gram">Gram (g)</option>
                <option value="ml">Mililiter (ml)</option>
                <option value="pcs">Pieces (pcs)</option>
              </select>
            </div>
            
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Sumber Bahan</label>
              <input 
                type="text" 
                name="sumber_bahan" 
                value={formData.sumber_bahan || ''} 
                onChange={handleChange} 
                placeholder="Contoh: Pengepul Lembang"
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
              />
            </div>
          </div>

          <hr className="border-gray-100" />
          
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-4">Informasi Nutrisi (per 1 {formData.satuan})</h3>
            <p className="text-sm text-gray-500 mb-4">Masukkan nilai nutrisi untuk setiap 1 unit satuan dasar. Jika satuannya gram, berarti nilai per 1 gram. (Saran: jika per 100g kalori 165, maka per 1 gram = 1.65).</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Kalori (kcal)</label>
                <input type="number" step="0.001" name="kalori_per_satuan" value={formData.kalori_per_satuan} onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Protein (g)</label>
                <input type="number" step="0.001" name="protein_per_satuan" value={formData.protein_per_satuan} onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Karbohidrat (g)</label>
                <input type="number" step="0.001" name="karbohidrat_per_satuan" value={formData.karbohidrat_per_satuan} onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Lemak (g)</label>
                <input type="number" step="0.001" name="lemak_per_satuan" value={formData.lemak_per_satuan} onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Serat (g)</label>
                <input type="number" step="0.001" name="serat_per_satuan" value={formData.serat_per_satuan} onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Gula (g)</label>
                <input type="number" step="0.001" name="gula_per_satuan" value={formData.gula_per_satuan} onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Sodium (mg)</label>
                <input type="number" step="0.001" name="sodium_per_satuan" value={formData.sodium_per_satuan} onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none" />
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Alergen (Opsional)</label>
            <input 
              type="text" 
              name="alergen" 
              value={formData.alergen || ''} 
              onChange={handleChange} 
              placeholder="Contoh: Susu, Kacang"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>

        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
          <button type="button" onClick={() => navigate('/admin/bahan')} className="px-6 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-100 font-medium transition-colors">
            Batal
          </button>
          <button type="submit" disabled={loading} className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center gap-2 font-medium transition-colors disabled:opacity-50">
            <Save size={20} />
            {loading ? 'Menyimpan...' : 'Simpan Bahan Baku'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BahanBakuForm;
