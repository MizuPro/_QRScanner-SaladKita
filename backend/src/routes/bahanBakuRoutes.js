const express = require('express');
const router = express.Router();
const bahanBakuController = require('../controllers/bahanBakuController');
const { protect, authorize } = require('../middlewares/authMiddleware');

// Get all bahan (Public)
router.route('/')
  .get(bahanBakuController.getAllBahanBaku);

// Semua rute bahan baku lainnya butuh auth dan min role Ahli Gizi / Admin
router.use(protect);
router.use(authorize('ADMIN', 'AHLI_GIZI'));

router.route('/')
  .post(bahanBakuController.createBahanBaku);

router.route('/:id')
  .get(bahanBakuController.getBahanBakuById)
  .put(bahanBakuController.updateBahanBaku)
  .delete(bahanBakuController.deleteBahanBaku);

module.exports = router;
