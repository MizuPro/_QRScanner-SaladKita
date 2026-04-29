const express = require('express');
const router = express.Router();
const bowlController = require('../controllers/bowlController');

router.post('/preview', bowlController.previewBowl);

module.exports = router;
