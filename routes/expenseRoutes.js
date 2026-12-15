const express = require('express');
const router = express.Router();
const expenseController = require('../controllers/expenseController');
const authenticate = require('../middleware/auth');

router.post('/', authenticate, expenseController.addExpense);
router.get('/', authenticate, expenseController.getExpenses);
router.delete('/:id', authenticate, expenseController.deleteExpense);

module.exports = router;