const InventoryModel = require('../models/inventoryModel');

class InventoryController {

  // ✅ NOVO MÉTODO (resolve seu erro)
  static async getAll(req, res) {
    try {
      const items = await InventoryModel.getAll();
      res.json(items);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  static async show(req, res) {
    try {
      const item = await InventoryModel.findByProductId(req.params.productId);
      if (!item) return res.status(404).json({ error: 'Estoque não encontrado para este produto' });
      res.json(item);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  static async update(req, res) {
    try {
      const { quantity } = req.body;

      if (quantity === undefined) {
        return res.status(400).json({ error: 'quantity é obrigatório' });
      }

      const item = await InventoryModel.findByProductId(req.params.productId);

      if (!item) {
        const created = await InventoryModel.create(req.params.productId, quantity);
        return res.status(201).json(created);
      }

      const updated = await InventoryModel.updateQuantity(req.params.productId, quantity);
      res.json(updated);

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  static async store(req, res) {
    try {
      const { product_id, quantity } = req.body;

      if (!product_id || quantity === undefined) {
        return res.status(400).json({ error: 'product_id e quantity são obrigatórios' });
      }

      const existing = await InventoryModel.findByProductId(product_id);

      if (existing) {
        return res.status(409).json({ error: 'Estoque já cadastrado para este produto' });
      }

      const created = await InventoryModel.create(product_id, quantity);
      res.status(201).json(created);

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = InventoryController;