import React, { useState, useEffect } from 'react';
import { Star, MessageSquare, Calendar, Filter, ChevronLeft, ChevronRight, BarChart3, TrendingUp, Users } from 'lucide-react';
import { feedbackService } from '../../../services/feedbackService';

const FeedbackList = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });

  useEffect(() => {
    fetchData();
  }, [pagination.page]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [feedbackRes, statsRes] = await Promise.all([
        feedbackService.getAllFeedback(pagination.page),
        feedbackService.getFeedbackStats()
      ]);

      if (feedbackRes.success) {
        setFeedbacks(feedbackRes.data);
        setPagination(feedbackRes.pagination);
      }
      if (statsRes.success) {
        setStats(statsRes.data);
      }
    } catch (error) {
      console.error('Gagal mengambil data feedback:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderRating = (score) => (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={12}
          className={`${
            star <= Math.round(score) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'
          }`}
        />
      ))}
      <span className="ml-1.5 text-xs font-bold text-gray-700">{score.toFixed(1)}</span>
    </div>
  );

  if (loading && feedbacks.length === 0) {
    return <div className="p-8 text-center text-gray-500">Memuat feedback...</div>;
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Feedback Pelanggan</h1>
        <p className="text-gray-500 text-sm">Monitor kepuasan pelanggan terhadap menu dan layanan.</p>
      </div>

      {/* Stats Overview */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Rata-rata Rasa', value: stats._avg.rating_rasa, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Kesegaran', value: stats._avg.rating_kesegaran, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Porsi', value: stats._avg.rating_porsi, color: 'text-orange-600', bg: 'bg-orange-50' },
            { label: 'Nutrisi', value: stats._avg.rating_informasi_nutrisi, color: 'text-purple-600', bg: 'bg-purple-50' }
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <p className="text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">{item.label}</p>
              <div className="flex items-end justify-between">
                <span className={`text-2xl font-black ${item.color}`}>{item.value ? item.value.toFixed(1) : '0.0'}</span>
                <div className={`p-2 ${item.bg} ${item.color} rounded-lg`}>
                  <TrendingUp size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Feedback Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex justify-between items-center">
          <h2 className="font-bold text-gray-800 flex items-center gap-2">
            <MessageSquare size={18} className="text-green-600" />
            Riwayat Feedback
          </h2>
          <div className="flex gap-2">
            <button className="p-2 bg-gray-50 text-gray-500 rounded-lg border border-gray-100 hover:bg-gray-100 transition-colors">
              <Filter size={18} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-50">
                <th className="px-6 py-4">Pelanggan / Menu</th>
                <th className="px-6 py-4">Rating Detail</th>
                <th className="px-6 py-4">Komentar</th>
                <th className="px-6 py-4">Waktu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {feedbacks.map((f) => (
                <tr key={f.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                        <Users size={18} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-800">{f.qr_code.menu.nama_menu}</p>
                        <p className="text-[10px] text-gray-400 font-mono">{f.qr_code.kode_qr}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-8 min-w-[120px]">
                        <span className="text-[10px] text-gray-400">Rasa</span>
                        {renderRating(f.rating_rasa)}
                      </div>
                      <div className="flex items-center justify-between gap-8">
                        <span className="text-[10px] text-gray-400">Segar</span>
                        {renderRating(f.rating_kesegaran)}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs text-gray-600 italic leading-relaxed max-w-xs">
                      {f.komentar ? `"${f.komentar}"` : <span className="text-gray-300">Tidak ada komentar</span>}
                    </p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-gray-400 text-[10px]">
                      <Calendar size={12} />
                      {new Date(f.created_at).toLocaleDateString('id-ID')}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-6 bg-gray-50/30 border-t border-gray-50 flex justify-between items-center">
          <p className="text-xs text-gray-400">Menampilkan {feedbacks.length} feedback</p>
          <div className="flex gap-2">
            <button 
              disabled={pagination.page === 1}
              onClick={() => setPagination(p => ({ ...p, page: p.page - 1 }))}
              className="p-2 bg-white border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 disabled:opacity-50 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="flex items-center px-4 text-xs font-bold text-gray-700">
              Halaman {pagination.page} dari {pagination.totalPages}
            </span>
            <button 
              disabled={pagination.page === pagination.totalPages}
              onClick={() => setPagination(p => ({ ...p, page: p.page + 1 }))}
              className="p-2 bg-white border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 disabled:opacity-50 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackList;
