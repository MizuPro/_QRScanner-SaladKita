import React, { useState, useEffect } from 'react';
import { MapPin, Plus, Edit2, Trash2, Clock, CheckCircle, XCircle, Search, Navigation } from 'lucide-react';
import { lokasiService } from '../../../services/lokasiService';

const LokasiList = () => {
  const [lokasi, setLokasi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentLokasi, setCurrentLokasi] = useState(null);
  
  // Form State
  const [formData, setFormData] = useState({
    nama: '',
    alamat: '',
    latitude: '',
    longitude: '',
    jadwal: '07:00 - 10:00',
    status: 'AKTIF'
  });

  useEffect(() => {
    fetchLokasi();
  }, []);

  const fetchLokasi = async () => {
    try {
      setLoading(true);
      const res = await lokasiService.getAllLokasi();
      if (res.success) {
        setLokasi(res.data);
      }
    } catch (error) {
      console.error('Gagal mengambil data lokasi:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (currentLokasi) {
        await lokasiService.updateLokasi(currentLokasi.id, formData);
      } else {
        await lokasiService.createLokasi(formData);
      }
      setIsModalOpen(false);
      resetForm();
      fetchLokasi();
    } catch (error) {
      alert('Gagal menyimpan lokasi');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Hapus lokasi ini?')) {
      try {
        await lokasiService.deleteLokasi(id);
        fetchLokasi();
      } catch (error) {
        alert('Gagal menghapus lokasi');
      }
    }
  };

  const openModal = (item = null) => {
    if (item) {
      setCurrentLokasi(item);
      setFormData({
        nama: item.nama,
        alamat: item.alamat,
        latitude: item.latitude || '',
        longitude: item.longitude || '',
        jadwal: item.jadwal,
        status: item.status
      });
    } else {
      resetForm();
    }
    setIsModalOpen(true);
  };

  const resetForm = () => {
    setCurrentLokasi(null);
    setFormData({
      nama: '',
      alamat: '',
      latitude: '',
      longitude: '',
      jadwal: '07:00 - 10:00',
      status: 'AKTIF'
    });
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Manajemen Lokasi Food Truck</h1>
          <p className="text-gray-500 text-sm">Kelola titik operasional harian Salad Kita.</p>
        </div>
        <button 
          onClick={() => openModal()}
          className="bg-green-600 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-green-700 transition-all shadow-lg shadow-green-600/20"
        >
          <Plus size={20} />
          Tambah Lokasi
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-50">
                <th className="px-6 py-4">Lokasi</th>
                <th className="px-6 py-4">Alamat</th>
                <th className="px-6 py-4">Jadwal</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {lokasi.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                        <MapPin size={20} />
                      </div>
                      <span className="text-sm font-bold text-gray-800">{item.nama}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs text-gray-500 max-w-xs truncate">{item.alamat}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-gray-600 text-xs">
                      <Clock size={14} className="text-gray-400" />
                      {item.jadwal}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                      item.status === 'AKTIF' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openModal(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={16} /></button>
                      <button onClick={() => handleDelete(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
              <h2 className="text-xl font-black text-gray-800">{currentLokasi ? 'Edit Lokasi' : 'Tambah Lokasi Baru'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><XCircle size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 block">Nama Lokasi</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Contoh: Depan Kampus ITB"
                    className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-green-500 outline-none transition-all"
                    value={formData.nama}
                    onChange={(e) => setFormData({...formData, nama: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 block">Alamat Lengkap</label>
                  <textarea 
                    required
                    placeholder="Alamat detail agar mudah ditemukan"
                    className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm h-24 focus:ring-2 focus:ring-green-500 outline-none transition-all resize-none"
                    value={formData.alamat}
                    onChange={(e) => setFormData({...formData, alamat: e.target.value})}
                  ></textarea>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 block">Jadwal Shift</label>
                    <input 
                      type="text" 
                      placeholder="07:00 - 10:00"
                      className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-green-500 outline-none transition-all"
                      value={formData.jadwal}
                      onChange={(e) => setFormData({...formData, jadwal: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 block">Status</label>
                    <select 
                      className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-green-500 outline-none transition-all"
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                    >
                      <option value="AKTIF">AKTIF</option>
                      <option value="TUTUP">TUTUP</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-4 bg-gray-50 text-gray-500 rounded-2xl font-bold hover:bg-gray-100 transition-all"
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  className="flex-[2] py-4 bg-green-600 text-white rounded-2xl font-bold shadow-lg shadow-green-600/20 hover:bg-green-700 transition-all"
                >
                  Simpan Lokasi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LokasiList;
