const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const paymentController = require('../controllers/paymentController');

router.post('/pay', authenticate, paymentController.createOrder);
router.get('/status/:orderId', authenticate, paymentController.verifyPayment);

module.exports = router;
