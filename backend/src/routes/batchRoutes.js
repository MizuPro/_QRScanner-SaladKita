const express = require('express');
const router = express.Router();
const batchController = require('../controllers/batchController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect);
router.use(authorize('ADMIN', 'AHLI_GIZI'));

router.get('/', batchController.getAllBatch);
router.post('/', batchController.createBatch);
router.get('/:id', batchController.getBatchById);
router.put('/:id/qc', batchController.updateBatchQC);

module.exports = router;
