const express = require('express');
const router = express.Router();
const lokasiController = require('../controllers/lokasiController');
const { authMiddleware, roleMiddleware } = require('../middlewares/authMiddleware');

// Publik
router.get('/', lokasiController.getLokasiAktif);

// Admin Only
router.get('/all', authMiddleware, roleMiddleware(['ADMIN', 'OWNER', 'STAFF_OPERASIONAL']), lokasiController.getAllLokasi);
router.post('/', authMiddleware, roleMiddleware(['ADMIN', 'OWNER']), lokasiController.createLokasi);
router.put('/:id', authMiddleware, roleMiddleware(['ADMIN', 'OWNER']), lokasiController.updateLokasi);
router.delete('/:id', authMiddleware, roleMiddleware(['ADMIN', 'OWNER']), lokasiController.deleteLokasi);

module.exports = router;
