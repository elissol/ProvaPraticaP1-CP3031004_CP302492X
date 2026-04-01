const express = require('express');
const router = express.Router();
const InventoryController = require('../controllers/inventoryController');

router.get('/', InventoryController.getAll); // 👈 ADICIONE ISSO
router.get('/:productId', InventoryController.show);
router.put('/:productId', InventoryController.update);
router.post('/', InventoryController.store);

module.exports = router;