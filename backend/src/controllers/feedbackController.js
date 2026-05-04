const prisma = require('../config/database');

// POST /api/feedback
exports.createFeedback = async (req, res) => {
  try {
    const { 
      kode_qr, 
      rating_rasa, 
      rating_kesegaran, 
      rating_porsi, 
      rating_informasi_nutrisi, 
      komentar 
    } = req.body;

    if (!kode_qr) {
      return res.status(400).json({ success: false, message: 'Kode QR diperlukan' });
    }

    // Cari ID QR berdasarkan kode_qr
    const qrCode = await prisma.qRCode.findUnique({
      where: { kode_qr }
    });

    if (!qrCode) {
      return res.status(404).json({ success: false, message: 'QR Code tidak valid' });
    }

    const feedback = await prisma.feedback.create({
      data: {
        id_qr: qrCode.id,
        rating_rasa: parseInt(rating_rasa),
        rating_kesegaran: parseInt(rating_kesegaran),
        rating_porsi: parseInt(rating_porsi),
        rating_informasi_nutrisi: parseInt(rating_informasi_nutrisi),
        komentar
      }
    });

    res.status(201).json({ success: true, message: 'Feedback berhasil dikirim', data: feedback });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// GET /api/feedback (Admin)
exports.getAllFeedback = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const [feedbacks, total] = await Promise.all([
      prisma.feedback.findMany({
        skip: parseInt(skip),
        take: parseInt(limit),
        orderBy: { created_at: 'desc' },
        include: {
          qr_code: {
            include: {
              menu: true
            }
          }
        }
      }),
      prisma.feedback.count()
    ]);

    res.status(200).json({
      success: true,
      data: feedbacks,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// GET /api/feedback/stats (Admin)
exports.getFeedbackStats = async (req, res) => {
  try {
    const stats = await prisma.feedback.aggregate({
      _avg: {
        rating_rasa: true,
        rating_kesegaran: true,
        rating_porsi: true,
        rating_informasi_nutrisi: true
      },
      _count: {
        id: true
      }
    });

    res.status(200).json({ success: true, data: stats });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
