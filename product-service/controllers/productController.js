const ProductModel = require('../models/productModel');

class ProductController {
  static async index(req, res) {
    try {
      const products = await ProductModel.findAll();
      res.json(products);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  static async show(req, res) {
    try {
      const product = await ProductModel.findById(req.params.id);
      if (!product) return res.status(404).json({ error: 'Produto não encontrado' });
      res.json(product);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  static async store(req, res) {
    try {
      const product = await ProductModel.create(req.body);
      res.status(201).json(product);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = ProductController;
