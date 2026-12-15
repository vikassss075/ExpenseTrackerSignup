const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const premiumController = require('../controllers/premiumController');

router.get('/showLeaderBoard', authenticate, premiumController.getLeaderboard);

module.exports = router;
