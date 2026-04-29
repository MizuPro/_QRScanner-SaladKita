const express = require('express');
const { login, register, getMe } = require('../controllers/authController');
const { protect, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/login', login);

// Only ADMIN can register new users
router.post('/register', protect, authorize('ADMIN'), register);

// Get current user profile
router.get('/me', protect, getMe);

module.exports = router;
