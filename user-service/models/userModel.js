const db = require('../config/database');

class UserModel {
  static async findAll() {
    const [rows] = await db.query('SELECT * FROM users');
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
  }

  static async create(data) {
    const { name, email } = data;
    const [result] = await db.query(
      'INSERT INTO users (name, email) VALUES (?, ?)',
      [name, email]
    );
    return { id: result.insertId, name, email };
  }
}

module.exports = UserModel;
