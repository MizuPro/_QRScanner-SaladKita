const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');
const { protect, authorize } = require('../middlewares/authMiddleware');

// Publik
router.post('/', feedbackController.createFeedback);

// Admin Only
router.get('/', protect, authorize('ADMIN', 'OWNER'), feedbackController.getAllFeedback);
router.get('/stats', protect, authorize('ADMIN', 'OWNER'), feedbackController.getFeedbackStats);

module.exports = router;
