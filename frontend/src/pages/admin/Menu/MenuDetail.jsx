import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Plus, Trash2, Search } from 'lucide-react';
import { menuService } from '../../../services/menuService';
import { bahanBakuService } from '../../../services/bahanBakuService';

const MenuDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(null);
  const [bahanList, setBahanList] = useState([]);
  const [komposisi, setKomposisi] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // For adding new bahan
  const [selectedBahanId, setSelectedBahanId] = useState('');
  const [jumlahBahan, setJumlahBahan] = useState('');

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [menuRes, bahanRes] = await Promise.all([
        menuService.getById(id),
        bahanBakuService.getAll({ limit: 100 }) // Get all for dropdown
      ]);

      if (menuRes.success) {
        setMenu(menuRes.data);
        // Format komposisi to match what we need
        const currentKomposisi = menuRes.data.komposisi.map(k => ({
          id_bahan: k.id_bahan,
          nama_bahan: k.bahan?.nama_bahan || 'Unknown',
          satuan: k.satuan,
          jumlah: k.jumlah
        }));
        setKomposisi(currentKomposisi);
      }
      if (bahanRes.success) {
        setBahanList(bahanRes.data);
      }
    } catch (err) {
      setError('Gagal memuat data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddBahan = () => {
    if (!selectedBahanId || !jumlahBahan) return;

    // Check if already exists
    if (komposisi.find(k => k.id_bahan === selectedBahanId)) {
      alert('Bahan ini sudah ada di komposisi');
      return;
    }

    const bahanInfo = bahanList.find(b => b.id === selectedBahanId);
    if (!bahanInfo) return;

    setKomposisi([
      ...komposisi,
      {
        id_bahan: bahanInfo.id,
        nama_bahan: bahanInfo.nama_bahan,
        satuan: bahanInfo.satuan,
        jumlah: parseFloat(jumlahBahan)
      }
    ]);

    // Reset inputs
    setSelectedBahanId('');
    setJumlahBahan('');
  };

  const handleRemoveBahan = (id_bahan) => {
    setKomposisi(komposisi.filter(k => k.id_bahan !== id_bahan));
  };

  const handleSaveKomposisi = async () => {
    try {
      setSaving(true);
      const payload = komposisi.map(k => ({
        id_bahan: k.id_bahan,
        jumlah: k.jumlah,
        satuan: k.satuan
      }));

      const res = await menuService.manageKomposisi(id, payload);
      if (res.success) {
        alert('Komposisi berhasil disimpan');
        fetchData(); // Refresh to get new total nutrisi
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal menyimpan komposisi');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Memuat data...</div>;
  if (!menu) return <div className="p-8 text-center text-red-500">Menu tidak ditemukan</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate('/admin/menu')} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft size={24} className="text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Detail & Komposisi Menu</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Menu Info Card */}
        <div className="md:col-span-1 bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4 h-fit">
          <div className="w-full aspect-square rounded-xl bg-gray-100 overflow-hidden">
            {menu.foto_produk ? (
              <img src={`${import.meta.env.VITE_API_URL.replace('/api', '')}${menu.foto_produk}`} alt={menu.nama_menu} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
            )}
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-800">{menu.nama_menu}</h2>
            <p className="text-sm text-gray-500">{menu.kategori} • Rp {menu.harga.toLocaleString('id-ID')}</p>
          </div>
          
          <hr className="border-gray-100" />
          
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Total Nutrisi Terkini:</h3>
            <div className="space-y-1 text-sm text-gray-600">
              <div className="flex justify-between"><span>Kalori:</span> <span className="font-medium">{Math.round(menu.total_nutrisi?.kalori || 0)} kcal</span></div>
              <div className="flex justify-between"><span>Protein:</span> <span className="font-medium">{Math.round(menu.total_nutrisi?.protein || 0)} g</span></div>
              <div className="flex justify-between"><span>Karbohidrat:</span> <span className="font-medium">{Math.round(menu.total_nutrisi?.karbohidrat || 0)} g</span></div>
              <div className="flex justify-between"><span>Lemak:</span> <span className="font-medium">{Math.round(menu.total_nutrisi?.lemak || 0)} g</span></div>
            </div>
            <p className="text-xs text-green-600 mt-2 italic">*Kalkulasi akan terupdate otomatis saat komposisi disimpan.</p>
          </div>
        </div>

        {/* Komposisi Manager */}
        <div className="md:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-[600px]">
          <div className="p-4 border-b border-gray-100 bg-gray-50">
            <h3 className="font-medium text-gray-800 mb-4">Kelola Resep / Komposisi</h3>
            
            {/* Add Item Form */}
            <div className="flex gap-2">
              <select 
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500 outline-none"
                value={selectedBahanId}
                onChange={(e) => setSelectedBahanId(e.target.value)}
              >
                <option value="">-- Pilih Bahan Baku --</option>
                {bahanList.map(b => (
                  <option key={b.id} value={b.id}>{b.nama_bahan} ({b.satuan})</option>
                ))}
              </select>
              <input 
                type="number" 
                placeholder="Jumlah" 
                className="w-24 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500 outline-none"
                value={jumlahBahan}
                onChange={(e) => setJumlahBahan(e.target.value)}
              />
              <button 
                onClick={handleAddBahan}
                className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>

          {/* List of current compositions */}
          <div className="flex-1 overflow-y-auto p-4">
            {komposisi.length === 0 ? (
              <div className="h-full flex items-center justify-center text-gray-400 text-sm">
                Belum ada bahan baku di menu ini.
              </div>
            ) : (
              <ul className="space-y-2">
                {komposisi.map((item, index) => (
                  <li key={index} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg bg-white">
                    <div>
                      <p className="font-medium text-gray-800 text-sm">{item.nama_bahan}</p>
                      <p className="text-xs text-gray-500">{item.jumlah} {item.satuan}</p>
                    </div>
                    <button 
                      onClick={() => handleRemoveBahan(item.id_bahan)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="p-4 border-t border-gray-100 bg-gray-50">
            <button 
              onClick={handleSaveKomposisi}
              disabled={saving}
              className="w-full py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center justify-center gap-2 font-medium transition-colors disabled:opacity-50"
            >
              <Save size={18} />
              {saving ? 'Menyimpan...' : 'Simpan Perubahan Komposisi'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuDetail;
