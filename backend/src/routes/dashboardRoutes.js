const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect);
router.use(authorize('ADMIN', 'OWNER', 'AHLI_GIZI', 'STAFF_OPERASIONAL'));

router.get('/summary', dashboardController.getSummary);

module.exports = router;

