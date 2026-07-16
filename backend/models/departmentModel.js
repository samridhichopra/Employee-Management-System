const { pool } = require('../config/db');

const DepartmentModel = {
  async create({ name, description }) {
    const [result] = await pool.query(
      `INSERT INTO departments (name, description) VALUES (:name, :description)`,
      { name, description: description || null }
    );
    return result.insertId;
  },

  async update(id, { name, description }) {
    await pool.query(
      `UPDATE departments SET name = :name, description = :description WHERE id = :id`,
      { name, description: description || null, id }
    );
  },

  async delete(id) {
    await pool.query(`DELETE FROM departments WHERE id = :id`, { id });
  },

  async findById(id) {
    const [rows] = await pool.query(`SELECT * FROM departments WHERE id = :id`, { id });
    return rows[0];
  },

  async findByName(name) {
    const [rows] = await pool.query(`SELECT * FROM departments WHERE name = :name`, { name });
    return rows[0];
  },

  async findAll() {
    const [rows] = await pool.query(
      `SELECT d.*, COUNT(e.id) AS employee_count
       FROM departments d LEFT JOIN employees e ON e.department_id = d.id
       GROUP BY d.id ORDER BY d.name ASC`
    );
    return rows;
  },

  async assignEmployees(departmentId, employeeIds) {
    if (!employeeIds || employeeIds.length === 0) return;
    // Update each employee's department individually (safe with named placeholders)
    for (const empId of employeeIds) {
      await pool.query(
        `UPDATE employees SET department_id = :departmentId WHERE id = :empId`,
        { departmentId, empId }
      );
    }
  },
};

module.exports = DepartmentModel;
