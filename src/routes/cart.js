const express = require('express');
const router = express.Router();
const verifyToken = require('../middlewares/verifyToken');
const { addToCartController, getCartController, removeFromCartController } = require('../controllers/cartController');

router.post('/add-to-cart', verifyToken, addToCartController);
router.get('/get-cart', verifyToken, getCartController);
router.delete('/remove-from-cart/:productId', verifyToken, removeFromCartController);

module.exports = router;