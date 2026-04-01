const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'admin1234!',
  database: 'db_inventory',
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;
