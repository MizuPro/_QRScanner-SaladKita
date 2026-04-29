const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');
const { protect, authorize } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

// Get endpoints are public or at least accessible to all
router.get('/', menuController.getAllMenu);
router.get('/:id', menuController.getMenuById);

// Protected routes (Admin, Ahli Gizi)
router.use(protect);
router.use(authorize('ADMIN', 'AHLI_GIZI'));

router.post('/', upload.single('foto_produk'), menuController.createMenu);
router.put('/:id', upload.single('foto_produk'), menuController.updateMenu);
router.delete('/:id', menuController.deleteMenu);
router.post('/:id/komposisi', menuController.manageKomposisi);

module.exports = router;
