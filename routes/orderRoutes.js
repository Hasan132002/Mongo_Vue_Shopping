const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { checkout, getOrders } = require('../controllers/orderController');

router.post('/checkout', protect, checkout); 
router.get('/', protect, getOrders);        

module.exports = router;
