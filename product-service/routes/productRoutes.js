const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/productController');

router.get('/', ProductController.index);
router.get('/:id', ProductController.show);
router.post('/', ProductController.store);

module.exports = router;
