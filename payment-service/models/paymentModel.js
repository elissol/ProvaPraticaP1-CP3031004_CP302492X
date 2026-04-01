const db = require('../config/database');

class PaymentModel {
  static async create(data) {
    const { order_id, amount, status } = data;
    const [result] = await db.query(
      'INSERT INTO payments (order_id, amount, status) VALUES (?, ?, ?)',
      [order_id, amount, status]
    );
    return { id: result.insertId, order_id, amount, status };
  }

  static async findByOrderId(orderId) {
    const [rows] = await db.query(
      'SELECT * FROM payments WHERE order_id = ?',
      [orderId]
    );
    return rows[0];
  }

  // ✅ MÉTODO QUE FALTAVA
  static async getAll() {
    const [rows] = await db.query('SELECT * FROM payments');
    return rows;
  }
}

module.exports = PaymentModel;