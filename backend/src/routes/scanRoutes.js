const express = require('express');
const router = express.Router();
const scanController = require('../controllers/scanController');

// Rute ini sengaja dibiarkan publik tanpa otentikasi
// agar pelanggan bisa scan QR dari HP mereka.
router.get('/:kode_qr', scanController.scanQR);

module.exports = router;
