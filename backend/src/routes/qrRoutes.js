const express = require('express');
const router = express.Router();
const qrController = require('../controllers/qrController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect);
router.use(authorize('ADMIN', 'AHLI_GIZI'));

router.get('/', qrController.getAllQR);
router.post('/generate', qrController.generateQR);
router.get('/batch/:id_batch', qrController.getQRByBatch);
router.put('/:id/status', qrController.updateQRStatus);

module.exports = router;
