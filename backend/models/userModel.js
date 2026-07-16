const { pool } = require('../config/db');

const UserModel = {
  async create({ name, email, hashedPassword, role = 'USER' }) {
    const [result] = await pool.query(
      `INSERT INTO users (name, email, password, role) VALUES (:name, :email, :password, :role)`,
      { name, email, password: hashedPassword, role }
    );
    return result.insertId;
  },

  async findByEmail(email) {
    const [rows] = await pool.query(`SELECT * FROM users WHERE email = :email`, { email });
    return rows[0];
  },

  async findById(id) {
    const [rows] = await pool.query(
      `SELECT id, name, email, role, avatar_url, is_active, created_at FROM users WHERE id = :id`,
      { id }
    );
    return rows[0];
  },

  async updateProfile(id, { name, avatar_url }) {
    await pool.query(
      `UPDATE users SET name = :name, avatar_url = :avatar_url WHERE id = :id`,
      { name, avatar_url, id }
    );
  },

  async updatePassword(id, hashedPassword) {
    await pool.query(`UPDATE users SET password = :password WHERE id = :id`, {
      password: hashedPassword,
      id,
    });
  },

  async setRefreshToken(id, token) {
    await pool.query(`UPDATE users SET refresh_token = :token WHERE id = :id`, { token, id });
  },

  async findByRefreshToken(token) {
    const [rows] = await pool.query(`SELECT * FROM users WHERE refresh_token = :token`, { token });
    return rows[0];
  },
};

module.exports = UserModel;
