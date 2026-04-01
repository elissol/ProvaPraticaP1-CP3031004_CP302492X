const db = require('../config/database');

class OrderModel {
  static async create(data) {
    const { user_id, items, total, status } = data;

    const [result] = await db.query(
      'INSERT INTO orders (user_id, items, total, status) VALUES (?, ?, ?, ?)',
      [
        user_id,
        JSON.stringify(items),
        total,
        status || 'CRIADO' // 👈 CORREÇÃO
      ]
    );

    return {
      id: result.insertId,
      user_id,
      items,
      total,
      status: status || 'CRIADO'
    };
  }

  static async findById(id) {
    const [rows] = await db.query('SELECT * FROM orders WHERE id = ?', [id]);

    if (rows[0] && typeof rows[0].items === 'string') {
      rows[0].items = JSON.parse(rows[0].items);
    }

    return rows[0];
  }

  static async updateStatus(id, status) {
    await db.query(
      'UPDATE orders SET status = ? WHERE id = ?',
      [status, id]
    );
  }

  static async findAll() {
    const [rows] = await db.query(
      'SELECT * FROM orders ORDER BY created_at DESC'
    );

    return rows.map(r => {
      if (typeof r.items === 'string') {
        r.items = JSON.parse(r.items);
      }
      return r;
    });
  }
}

module.exports = OrderModel;