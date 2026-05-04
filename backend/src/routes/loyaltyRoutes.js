const express = require('express');
const router = express.Router();
const loyaltyController = require('../controllers/loyaltyController');

router.get('/summary', loyaltyController.getSummary);
router.get('/rewards', loyaltyController.getRewards);

module.exports = router;
