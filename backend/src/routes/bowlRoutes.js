const express = require('express');
const router = express.Router();
const bowlController = require('../controllers/bowlController');

router.get('/presets', bowlController.getPresets);
router.post('/preview', bowlController.previewBowl);

module.exports = router;
