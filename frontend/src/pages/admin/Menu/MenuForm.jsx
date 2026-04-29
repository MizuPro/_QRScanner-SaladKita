import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Image as ImageIcon } from 'lucide-react';
import { menuService } from '../../../services/menuService';

const MenuForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    nama_menu: '',
    deskripsi: '',
    kategori: 'Salad',
    harga: 0,
    status_menu: 'AKTIF',
  });
  const [fotoFile, setFotoFile] = useState(null);
  const [fotoPreview, setFotoPreview] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEdit) {
      const fetchDetail = async () => {
        try {
          const res = await menuService.getById(id);
          if (res.success) {
            setFormData({
              nama_menu: res.data.nama_menu,
              deskripsi: res.data.deskripsi || '',
              kategori: res.data.kategori || 'Salad',
              harga: res.data.harga,
              status_menu: res.data.status_menu,
            });
            if (res.data.foto_produk) {
              setFotoPreview(`${import.meta.env.VITE_API_URL.replace('/api', '')}${res.data.foto_produk}`);
            }
          }
        } catch (err) {
          setError('Gagal mengambil data menu');
        }
      };
      fetchDetail();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFotoFile(file);
      setFotoPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const submitData = new FormData();
      Object.keys(formData).forEach(key => {
        submitData.append(key, formData[key]);
      });
      if (fotoFile) {
        submitData.append('foto_produk', fotoFile);
      }

      if (isEdit) {
        await menuService.update(id, submitData);
      } else {
        await menuService.create(submitData);
      }
      navigate('/admin/menu');
    } catch (err) {
      setError(err.response?.data?.message || 'Terjadi kesalahan saat menyimpan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate('/admin/menu')} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft size={24} className="text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">
          {isEdit ? 'Edit Menu' : 'Tambah Menu Baru'}
        </h1>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm border border-red-100">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 space-y-6">
          
          <div className="flex flex-col md:flex-row gap-6">
            {/* Image Upload */}
            <div className="w-full md:w-1/3 space-y-2">
              <label className="text-sm font-medium text-gray-700">Foto Produk</label>
              <div 
                className="border-2 border-dashed border-gray-200 rounded-xl h-48 flex flex-col items-center justify-center relative overflow-hidden bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
                onClick={() => document.getElementById('foto_upload').click()}
              >
                {fotoPreview ? (
                  <img src={fotoPreview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-4">
                    <ImageIcon className="mx-auto text-gray-400 mb-2" size={32} />
                    <span className="text-sm text-gray-500">Klik untuk upload foto</span>
                  </div>
                )}
                <input 
                  id="foto_upload"
                  type="file" 
                  accept="image/jpeg, image/png, image/webp"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
              <p className="text-xs text-gray-400 text-center">Format: JPG, PNG, WEBP (Maks 5MB)</p>
            </div>

            {/* Basic Info */}
            <div className="w-full md:w-2/3 space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Nama Menu *</label>
                <input 
                  type="text" 
                  name="nama_menu" 
                  value={formData.nama_menu} 
                  onChange={handleChange} 
                  required
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Harga (Rp) *</label>
                  <input 
                    type="number" 
                    name="harga" 
                    value={formData.harga} 
                    onChange={handleChange} 
                    required
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Kategori</label>
                  <select 
                    name="kategori" 
                    value={formData.kategori} 
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                  >
                    <option value="Salad">Salad</option>
                    <option value="Wrap">Wrap</option>
                    <option value="Minuman">Minuman</option>
                    <option value="Snack">Snack</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Status Menu</label>
                <select 
                  name="status_menu" 
                  value={formData.status_menu} 
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                >
                  <option value="AKTIF">Aktif (Ditampilkan)</option>
                  <option value="NONAKTIF">Nonaktif (Disembunyikan)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Deskripsi Singkat</label>
            <textarea 
              name="deskripsi" 
              value={formData.deskripsi} 
              onChange={handleChange} 
              rows={3}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            ></textarea>
          </div>
          
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
          <button type="button" onClick={() => navigate('/admin/menu')} className="px-6 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-100 font-medium transition-colors">
            Batal
          </button>
          <button type="submit" disabled={loading} className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center gap-2 font-medium transition-colors disabled:opacity-50">
            <Save size={20} />
            {loading ? 'Menyimpan...' : 'Simpan Menu'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MenuForm;
