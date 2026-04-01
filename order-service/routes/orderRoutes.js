const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/orderController');

router.get('/', OrderController.index);
router.get('/:id', OrderController.show);
router.post('/', OrderController.store);

module.exports = router;
