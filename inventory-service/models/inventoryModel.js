const db = require('../config/database');

class InventoryModel {

  // ✅ NOVO MÉTODO (necessário para GET /inventory)
  static async getAll() {
    const [rows] = await db.query('SELECT * FROM inventory');
    return rows;
  }

  static async findByProductId(productId) {
    const [rows] = await db.query(
      'SELECT * FROM inventory WHERE product_id = ?',
      [productId]
    );
    return rows[0];
  }

  static async create(productId, quantity) {
    const [result] = await db.query(
      `INSERT INTO inventory (product_id, quantity) 
       VALUES (?, ?) 
       ON DUPLICATE KEY UPDATE quantity = ?`,
      [productId, quantity, quantity]
    );

    return { product_id: productId, quantity };
  }

  static async updateQuantity(productId, quantity) {
    await db.query(
      'UPDATE inventory SET quantity = ? WHERE product_id = ?',
      [quantity, productId]
    );

    return { product_id: productId, quantity };
  }
}

module.exports = InventoryModel;