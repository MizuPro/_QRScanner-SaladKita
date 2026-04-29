import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, QrCode, Download, Printer, CheckCircle, XCircle } from 'lucide-react';
import { batchService } from '../../../services/batchService';
import { qrService } from '../../../services/qrService';

const BatchDetail = () => {
  const { id } = useParams();
  
  const [batch, setBatch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [savingQC, setSavingQC] = useState(false);
  
  const [qcStatus, setQcStatus] = useState('');
  const [qcNote, setQcNote] = useState('');

  useEffect(() => {
    fetchBatchDetail();
  }, [id]);

  const fetchBatchDetail = async () => {
    try {
      setLoading(true);
      const res = await batchService.getById(id);
      if (res.success) {
        setBatch(res.data);
        setQcStatus(res.data.status_quality_control);
        setQcNote(res.data.catatan_qc || '');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateQR = async () => {
    if (!window.confirm(`Generate sisa QR Code untuk batch ini?`)) return;
    
    try {
      setGenerating(true);
      const res = await qrService.generate(id);
      if (res.success) {
        alert(res.message);
        fetchBatchDetail(); // Refresh data
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal generate QR Code');
    } finally {
      setGenerating(false);
    }
  };

  const handleSaveQC = async () => {
    try {
      setSavingQC(true);
      const res = await batchService.updateQC(id, {
        status_quality_control: qcStatus,
        catatan_qc: qcNote
      });
      if (res.success) {
        alert('Status QC berhasil disimpan');
        fetchBatchDetail();
      }
    } catch (err) {
      alert('Gagal menyimpan status QC');
    } finally {
      setSavingQC(false);
    }
  };

  const downloadQR = (qrDataUrl, kodeQr) => {
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `${kodeQr}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Memuat data...</div>;
  if (!batch) return <div className="p-8 text-center text-red-500">Batch tidak ditemukan</div>;

  const totalGenerated = batch.qr_codes?.length || 0;
  const isFullyGenerated = totalGenerated >= batch.jumlah_produk;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/admin/batch" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft size={24} className="text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Detail Batch Produksi</h1>
          <p className="text-gray-500">{batch.kode_batch}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Info & QC Panel */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
            <h2 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-2">Informasi Produksi</h2>
            
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-500 mb-1">Menu</p>
                <p className="font-medium text-gray-800">{batch.menu?.nama_menu}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-500 mb-1">Tanggal</p>
                  <p className="font-medium text-gray-800">{new Date(batch.tanggal_produksi).toLocaleDateString('id-ID')}</p>
                </div>
                <div>
                  <p className="text-gray-500 mb-1">Jumlah</p>
                  <p className="font-medium text-gray-800">{batch.jumlah_produk} porsi</p>
                </div>
              </div>
              <div>
                <p className="text-gray-500 mb-1">PIC Produksi</p>
                <p className="font-medium text-gray-800">{batch.pic_produksi || '-'}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
            <h2 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-2">Quality Control</h2>
            
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Status QC</label>
                <select 
                  value={qcStatus} 
                  onChange={(e) => setQcStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500 outline-none"
                >
                  <option value="PENDING">Menunggu QC</option>
                  <option value="PASSED">Lolos (Passed)</option>
                  <option value="FAILED">Gagal (Failed)</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Catatan QC</label>
                <textarea 
                  value={qcNote} 
                  onChange={(e) => setQcNote(e.target.value)}
                  rows="3"
                  placeholder="Tambahkan catatan jika ada masalah..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500 outline-none"
                ></textarea>
              </div>
              <button 
                onClick={handleSaveQC}
                disabled={savingQC}
                className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
              >
                {savingQC ? 'Menyimpan...' : 'Simpan Status QC'}
              </button>
            </div>
          </div>
        </div>

        {/* QR Code Panel */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col min-h-[500px]">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center flex-wrap gap-4">
            <div>
              <h2 className="text-lg font-bold text-gray-800">QR Code Label</h2>
              <p className="text-sm text-gray-500">Dihasilkan: {totalGenerated} dari {batch.jumlah_produk}</p>
            </div>
            
            <div className="flex gap-2">
              <button 
                onClick={handleGenerateQR}
                disabled={isFullyGenerated || generating}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center gap-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:bg-gray-300 disabled:text-gray-500"
              >
                <QrCode size={18} />
                {generating ? 'Memproses...' : 'Generate QR'}
              </button>
              
              <button 
                onClick={() => window.print()}
                disabled={totalGenerated === 0}
                className="px-4 py-2 border border-gray-200 text-gray-700 hover:bg-gray-100 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors disabled:opacity-50"
              >
                <Printer size={18} />
                Print
              </button>
            </div>
          </div>

          <div className="p-6 flex-1 overflow-y-auto bg-gray-100/50">
            {totalGenerated === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
                <QrCode size={48} className="opacity-20" />
                <p>Belum ada QR Code yang di-generate untuk batch ini.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {batch.qr_codes.map((qr) => (
                  <div key={qr.id} className="bg-white p-3 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center space-y-2 relative group">
                    <img src={qr.url_qr} alt={qr.kode_qr} className="w-full aspect-square object-contain" />
                    <p className="text-[10px] font-mono text-gray-500 text-center w-full truncate" title={qr.kode_qr}>{qr.kode_qr}</p>
                    
                    {/* Hover actions */}
                    <div className="absolute inset-0 bg-black/60 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button 
                        onClick={() => downloadQR(qr.url_qr, qr.kode_qr)}
                        className="p-2 bg-white text-gray-800 rounded-full hover:bg-green-50 hover:text-green-600 transition-colors"
                        title="Download PNG"
                      >
                        <Download size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default BatchDetail;
