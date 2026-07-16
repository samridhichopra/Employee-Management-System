// One-off script to create a default admin account.
// Run with: node utils/seedAdmin.js
require('dotenv').config();
const bcrypt = require('bcrypt');
const { pool } = require('../config/db');

const ADMIN = {
  name: 'System Admin',
  email: 'admin@ems.com',
  password: 'Admin@123',
  role: 'ADMIN',
};

(async () => {
  try {
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [ADMIN.email]);
    if (existing.length) {
      console.log('Admin user already exists.');
      process.exit(0);
    }

    const hashed = await bcrypt.hash(ADMIN.password, 10);
    await pool.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [ADMIN.name, ADMIN.email, hashed, ADMIN.role]
    );

    console.log('✅ Admin user created:');
    console.log(`   Email: ${ADMIN.email}`);
    console.log(`   Password: ${ADMIN.password}`);
    process.exit(0);
  } catch (err) {
    console.error('Failed to seed admin:', err.message);
    process.exit(1);
  }
})();
