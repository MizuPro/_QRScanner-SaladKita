import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Send, ArrowLeft, CheckCircle, MessageSquare, Utensils, Zap, ShoppingBag, Leaf } from 'lucide-react';
import { feedbackService } from '../../services/feedbackService';

const FeedbackForm = () => {
  const { kode_qr } = useParams();
  const navigate = useNavigate();
  
  const [ratings, setRatings] = useState({
    rating_rasa: 5,
    rating_kesegaran: 5,
    rating_porsi: 5,
    rating_informasi_nutrisi: 5
  });
  const [komentar, setKomentar] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleRatingChange = (category, value) => {
    setRatings(prev => ({ ...prev, [category]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await feedbackService.createFeedback({
        kode_qr,
        ...ratings,
        komentar
      });

      if (res.success) {
        setSubmitted(true);
        setTimeout(() => {
          navigate(`/product/${kode_qr}`);
        }, 3000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal mengirim feedback');
    } finally {
      setLoading(false);
    }
  };

  const RatingStars = ({ category, label, icon }) => (
    <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-green-50 text-green-600 rounded-xl">
          {icon}
        </div>
        <span className="font-bold text-gray-800">{label}</span>
      </div>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => handleRatingChange(category, star)}
            className="focus:outline-none transition-transform active:scale-90"
          >
            <Star
              size={32}
              className={`${
                star <= ratings[category]
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-200'
              } transition-colors`}
            />
          </button>
        ))}
      </div>
    </div>
  );

  if (submitted) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8 shadow-xl shadow-green-600/10 animate-bounce-slow">
          <CheckCircle size={48} />
        </div>
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Terima Kasih!</h2>
        <p className="text-gray-500 mb-8 leading-relaxed max-w-xs">
          Feedback kamu sangat berharga untuk membantu Salad Kita memberikan kualitas terbaik setiap hari.
        </p>
        <div className="text-xs text-gray-400">Kamu akan diarahkan kembali sebentar lagi...</div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      {/* Top Bar */}
      <div className="flex items-center px-6 py-4 bg-white sticky top-0 z-40 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-2 mr-2 text-gray-600 hover:bg-gray-50 rounded-full transition-colors"><ArrowLeft size={20} /></button>
        <div className="text-xs text-gray-500 flex gap-2">
          <span>{kode_qr}</span>
          <span className="text-gray-300">/</span>
          <span className="text-green-600 font-bold">Feedback Pelanggan</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-10">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Bagaimana Pengalamanmu?</h1>
            <p className="text-gray-500 leading-relaxed">Masukanmu membantu kami menjaga standar kesegaran dan rasa Salad Kita.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <RatingStars 
                category="rating_rasa" 
                label="Rasa Menu" 
                icon={<Utensils size={20}/>} 
              />
              <RatingStars 
                category="rating_kesegaran" 
                label="Kesegaran Bahan" 
                icon={<Zap size={20}/>} 
              />
              <RatingStars 
                category="rating_porsi" 
                label="Porsi Bowl" 
                icon={<ShoppingBag size={20}/>} 
              />
              <RatingStars 
                category="rating_informasi_nutrisi" 
                label="Kejelasan Nutrisi" 
                icon={<Leaf size={20}/>} 
              />
            </div>

            <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gray-50 text-gray-400 rounded-xl">
                  <MessageSquare size={20} />
                </div>
                <label className="font-bold text-gray-800">Tulis Komentar (Opsional)</label>
              </div>
              <textarea
                value={komentar}
                onChange={(e) => setKomentar(e.target.value)}
                placeholder="Apa yang paling kamu sukai atau apa yang perlu kami perbaiki?"
                className="w-full h-32 p-5 bg-gray-50 border border-gray-100 rounded-3xl text-sm focus:ring-2 focus:ring-green-500 outline-none transition-all resize-none"
              ></textarea>
            </div>

            {error && (
              <div className="p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-medium border border-red-100">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white py-5 rounded-[24px] font-bold flex items-center justify-center gap-3 shadow-xl shadow-green-600/20 hover:bg-green-700 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <Send size={20} />
                  Kirim Feedback
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FeedbackForm;
