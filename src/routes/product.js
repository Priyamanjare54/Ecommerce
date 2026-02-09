const express = require('express');
const router = express.Router();
const verifyToken = require('../middlewares/verifyToken');
const verifyAdmin = require('../middlewares/verifyAdmin');
const { createProductController, getProductsController, getProductByIdController, updateProductController, deleteProductController , upload } = require('../controllers/productController');

router.post('/create-product',verifyToken, verifyAdmin, createProductController);
router.get('/get-products', getProductsController);
router.get('/get-product/:id', getProductByIdController);
router.put('/update-product/:id', verifyToken, verifyAdmin, updateProductController);
router.delete('/delete-product/:id',verifyToken, verifyAdmin, deleteProductController);

module.exports = router;