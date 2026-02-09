const express = require('express');
const router = express.Router();
const verifyToken = require('../middlewares/verifyToken');
const { createOrderController,
     getOrdersController,
      getOrderByIdController,
       updateOrderController,
        deleteOrderController
     } = require('../controllers/orderController');
const verifyAdmin = require('../middlewares/verifyAdmin');

router.post('/create-order', verifyToken, createOrderController);
router.get('/get-orders', verifyToken, getOrdersController);
router.get('/get-order/:id', verifyToken, getOrderByIdController);
router.put('/update-order/:id', verifyToken, verifyAdmin, updateOrderController);
router.delete('/delete-order/:id', verifyToken, verifyAdmin, deleteOrderController);

module.exports = router;