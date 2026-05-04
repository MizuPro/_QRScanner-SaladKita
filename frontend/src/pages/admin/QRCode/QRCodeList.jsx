import { useEffect, useMemo, useState } from 'react';
import { Download, Eye, Filter, Loader2, QrCode, RefreshCw, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { qrService } from '../../../services/qrService';

const statusClasses = {
  DRAFT: 'bg-gray-100 text-gray-700 border-gray-200',
  AKTIF: 'bg-green-50 text-green-700 border-green-200',
  EXPIRED: 'bg-orange-50 text-orange-700 border-orange-200',
  NONAKTIF: 'bg-red-50 text-red-700 border-red-200',
};

const statusOptions = ['DRAFT', 'AKTIF', 'EXPIRED', 'NONAKTIF'];

const formatDate = (date) => {
  if (!date) return '-';
  return new Date(date).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const QRCodeList = () => {
  const [qrs, setQrs] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState('');
  const [error, setError] = useState('');

  const queryParams = useMemo(() => ({
    page: pagination.page,
    limit: 20,
    status,
    search,
  }), [pagination.page, search, status]);

  const fetchQRs = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await qrService.getAll(queryParams);
      if (res.success) {
        setQrs(res.data || []);
        setPagination(res.pagination || { page: 1, totalPages: 1, total: 0 });
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Gagal memuat daftar QR Code');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQRs();
  }, [queryParams]);

  const handleSearch = (event) => {
    event.preventDefault();
    setPagination((prev) => ({ ...prev, page: 1 }));
    fetchQRs();
  };

  const handleStatusChange = async (id, nextStatus) => {
    try {
      setUpdatingId(id);
      const res = await qrService.updateStatus(id, nextStatus);
      if (res.success) {
        setQrs((prev) => prev.map((qr) => (qr.id === id ? { ...qr, status_qr: nextStatus } : qr)));
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Gagal memperbarui status QR');
    } finally {
      setUpdatingId('');
    }
  };

  const downloadQR = (qrDataUrl, kodeQr) => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `${kodeQr}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manajemen QR Code</h1>
          <p className="mt-1 text-sm text-gray-500">
            Pantau QR label produksi, ubah status, preview halaman scan, dan download QR untuk dicetak.
          </p>
        </div>
        <Link to="/admin/batch" className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-700">
          <QrCode size={18} />
          Generate dari Batch
        </Link>
      </div>

      <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <form onSubmit={handleSearch} className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari kode QR, menu, atau batch..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />
          </form>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <select
                value={status}
                onChange={(event) => {
                  setStatus(event.target.value);
                  setPagination((prev) => ({ ...prev, page: 1 }));
                }}
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-8 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100 sm:w-44"
              >
                <option value="">Semua Status</option>
                {statusOptions.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={fetchQRs}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-5 py-4">
          <p className="text-sm font-semibold text-gray-700">
            Total QR Code: <span className="text-gray-950">{pagination.total || 0}</span>
          </p>
        </div>

        {loading ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 text-gray-500">
            <Loader2 className="h-8 w-8 animate-spin text-green-600" />
            <p className="text-sm font-medium">Memuat daftar QR Code...</p>
          </div>
        ) : qrs.length === 0 ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 text-center text-gray-500">
            <QrCode className="h-12 w-12 text-gray-300" />
            <div>
              <p className="font-semibold text-gray-700">Belum ada QR Code</p>
              <p className="mt-1 text-sm">Generate QR dari halaman detail batch produksi.</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-[980px] w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs font-bold uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-3">Kode QR</th>
                  <th className="px-5 py-3">Menu</th>
                  <th className="px-5 py-3">Batch</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Tanggal</th>
                  <th className="px-5 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {qrs.map((qr) => (
                  <tr key={qr.id} className="hover:bg-gray-50/60">
                    <td className="px-5 py-4">
                      <div className="font-mono text-xs font-semibold text-gray-900">{qr.kode_qr}</div>
                      <div className="mt-1 text-xs text-gray-500">Dibuat oleh {qr.user?.nama || '-'}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-semibold text-gray-900">{qr.menu?.nama_menu || '-'}</div>
                      <div className="mt-1 text-xs text-gray-500">{qr.menu?.kategori || 'Tanpa kategori'}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-mono text-xs font-semibold text-gray-800">{qr.batch?.kode_batch || '-'}</div>
                      <div className="mt-1 text-xs text-gray-500">Produksi {formatDate(qr.batch?.tanggal_produksi)}</div>
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={qr.status_qr}
                        disabled={updatingId === qr.id}
                        onChange={(event) => handleStatusChange(qr.id, event.target.value)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-bold outline-none ${statusClasses[qr.status_qr] || statusClasses.DRAFT}`}
                      >
                        {statusOptions.map((item) => (
                          <option key={item} value={item}>{item}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-4 text-gray-600">{formatDate(qr.tanggal_generate)}</td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          to={`/product/${qr.kode_qr}`}
                          target="_blank"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-green-50 hover:text-green-700"
                          title="Preview halaman scan"
                        >
                          <Eye size={17} />
                        </Link>
                        <button
                          type="button"
                          onClick={() => downloadQR(qr.url_qr, qr.kode_qr)}
                          disabled={!qr.url_qr}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-green-50 hover:text-green-700 disabled:cursor-not-allowed disabled:opacity-40"
                          title="Download QR"
                        >
                          <Download size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && qrs.length > 0 && (
          <div className="flex items-center justify-between border-t border-gray-100 px-5 py-4 text-sm">
            <button
              type="button"
              disabled={pagination.page <= 1}
              onClick={() => setPagination((prev) => ({ ...prev, page: prev.page - 1 }))}
              className="rounded-lg border border-gray-200 px-3 py-2 font-semibold text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Sebelumnya
            </button>
            <span className="font-medium text-gray-500">
              Halaman {pagination.page} dari {pagination.totalPages || 1}
            </span>
            <button
              type="button"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => setPagination((prev) => ({ ...prev, page: prev.page + 1 }))}
              className="rounded-lg border border-gray-200 px-3 py-2 font-semibold text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Berikutnya
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QRCodeList;

