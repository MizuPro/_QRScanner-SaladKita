const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');
const { authMiddleware, roleMiddleware } = require('../middlewares/authMiddleware');

// Publik
router.post('/', feedbackController.createFeedback);

// Admin Only
router.get('/', authMiddleware, roleMiddleware(['ADMIN', 'OWNER']), feedbackController.getAllFeedback);
router.get('/stats', authMiddleware, roleMiddleware(['ADMIN', 'OWNER']), feedbackController.getFeedbackStats);

module.exports = router;
