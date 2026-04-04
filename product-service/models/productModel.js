const db = require('../config/database');

class ProductModel {
  static async findAll() {
    const [rows] = await db.query('SELECT * FROM products');
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
    return rows[0];
  }

  static async create(data) {
    const { name, description, price } = data;
    const [result] = await db.query(
      'INSERT INTO products (name, description, price) VALUES (?, ?, ?)',
      [name, description, price]
    );
    return { id: result.insertId, name, description, price };
  }
}

module.exports = ProductModel;
