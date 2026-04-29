import React, { useState, useEffect } from 'react';
import { Plus, Eye, CheckCircle, XCircle, Clock } from 'lucide-react';
import { batchService } from '../../../services/batchService';
import { Link } from 'react-router-dom';

const BatchList = () => {
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await batchService.getAll();
      if (res.success) {
        setBatches(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'PASSED':
        return <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs flex items-center gap-1 w-fit"><CheckCircle size={12}/> Lolos QC</span>;
      case 'FAILED':
        return <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs flex items-center gap-1 w-fit"><XCircle size={12}/> Gagal QC</span>;
      default:
        return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs flex items-center gap-1 w-fit"><Clock size={12}/> Menunggu QC</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Batch Produksi</h1>
        <Link to="/admin/batch/tambah" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus size={20} /> Buat Batch Baru
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 text-center text-gray-500">Memuat data...</div>
          ) : batches.length === 0 ? (
            <div className="p-8 text-center text-gray-500">Belum ada data batch produksi</div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-600 text-sm">
                  <th className="p-4 border-b font-medium">Kode Batch</th>
                  <th className="p-4 border-b font-medium">Tanggal Produksi</th>
                  <th className="p-4 border-b font-medium">Menu</th>
                  <th className="p-4 border-b font-medium">Jumlah</th>
                  <th className="p-4 border-b font-medium">Progress QR</th>
                  <th className="p-4 border-b font-medium">Status QC</th>
                  <th className="p-4 border-b font-medium text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {batches.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/50">
                    <td className="p-4 font-medium text-gray-800">{item.kode_batch}</td>
                    <td className="p-4 text-gray-600">{new Date(item.tanggal_produksi).toLocaleDateString('id-ID')}</td>
                    <td className="p-4 text-gray-600">{item.menu?.nama_menu || '-'}</td>
                    <td className="p-4 text-gray-600">{item.jumlah_produk} porsi</td>
                    <td className="p-4 text-gray-600">
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-500 h-2 rounded-full" 
                            style={{ width: `${(item._count?.qr_codes / item.jumlah_produk) * 100 || 0}%` }}
                          ></div>
                        </div>
                        <span className="text-xs">{item._count?.qr_codes || 0}/{item.jumlah_produk}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      {getStatusBadge(item.status_quality_control)}
                    </td>
                    <td className="p-4 text-right">
                      <Link to={`/admin/batch/${item.id}`} className="inline-flex p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" title="Detail & QR">
                        <Eye size={18} />
                      </Link>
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

export default BatchList;
