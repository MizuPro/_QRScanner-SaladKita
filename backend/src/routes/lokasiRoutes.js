const express = require('express');
const router = express.Router();
const lokasiController = require('../controllers/lokasiController');
const { protect, authorize } = require('../middlewares/authMiddleware');

// Publik
router.get('/', lokasiController.getLokasiAktif);

// Admin Only
router.get('/all', protect, authorize('ADMIN', 'OWNER', 'STAFF_OPERASIONAL'), lokasiController.getAllLokasi);
router.post('/', protect, authorize('ADMIN', 'OWNER'), lokasiController.createLokasi);
router.put('/:id', protect, authorize('ADMIN', 'OWNER'), lokasiController.updateLokasi);
router.delete('/:id', protect, authorize('ADMIN', 'OWNER'), lokasiController.deleteLokasi);

module.exports = router;
