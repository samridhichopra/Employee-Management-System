const { pool } = require('../config/db');

const EmployeeModel = {
  async create(data, createdBy) {
    const {
      first_name, last_name, email, phone, designation,
      department_id, salary, date_of_joining, status, gender, address,
    } = data;

    const [result] = await pool.query(
      `INSERT INTO employees
        (first_name, last_name, email, phone, designation, department_id,
         salary, date_of_joining, status, gender, address, created_by)
       VALUES
        (:first_name, :last_name, :email, :phone, :designation, :department_id,
         :salary, :date_of_joining, :status, :gender, :address, :created_by)`,
      {
        first_name, last_name, email, phone: phone || null, designation: designation || null,
        department_id: department_id || null, salary: salary || 0,
        date_of_joining: date_of_joining || null, status: status || 'ACTIVE',
        gender: gender || null, address: address || null, created_by: createdBy,
      }
    );
    return result.insertId;
  },

  async update(id, data) {
    const {
      first_name, last_name, email, phone, designation,
      department_id, salary, date_of_joining, status, gender, address,
    } = data;

    await pool.query(
      `UPDATE employees SET
        first_name = :first_name, last_name = :last_name, email = :email,
        phone = :phone, designation = :designation, department_id = :department_id,
        salary = :salary, date_of_joining = :date_of_joining, status = :status,
        gender = :gender, address = :address
       WHERE id = :id`,
      {
        first_name, last_name, email, phone: phone || null, designation: designation || null,
        department_id: department_id || null, salary: salary || 0,
        date_of_joining: date_of_joining || null, status: status || 'ACTIVE',
        gender: gender || null, address: address || null, id,
      }
    );
  },

  async delete(id) {
    await pool.query(`DELETE FROM employees WHERE id = :id`, { id });
  },

  async findById(id) {
    const [rows] = await pool.query(
      `SELECT e.*, d.name AS department_name
       FROM employees e
       LEFT JOIN departments d ON e.department_id = d.id
       WHERE e.id = :id`,
      { id }
    );
    return rows[0];
  },

  async findByEmail(email) {
    const [rows] = await pool.query(`SELECT * FROM employees WHERE email = :email`, { email });
    return rows[0];
  },

  // Combined search + filter + sort + pagination
  async findAll({ search, department_id, status, sortBy = 'created_at', sortOrder = 'DESC', page = 1, limit = 10 }) {
    const allowedSortColumns = ['first_name', 'last_name', 'salary', 'date_of_joining', 'created_at'];
    const safeSortBy = allowedSortColumns.includes(sortBy) ? sortBy : 'created_at';
    const safeSortOrder = sortOrder.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    let whereClauses = [];
    const params = {};

    if (search) {
      whereClauses.push(
        `(e.first_name LIKE :search OR e.last_name LIKE :search OR e.email LIKE :search OR e.designation LIKE :search)`
      );
      params.search = `%${search}%`;
    }
    if (department_id) {
      whereClauses.push(`e.department_id = :department_id`);
      params.department_id = department_id;
    }
    if (status) {
      whereClauses.push(`e.status = :status`);
      params.status = status;
    }

    const whereSQL = whereClauses.length ? `WHERE ${whereClauses.join(' AND ')}` : '';
    const offset = (Number(page) - 1) * Number(limit);

    const [rows] = await pool.query(
      `SELECT e.*, d.name AS department_name
       FROM employees e
       LEFT JOIN departments d ON e.department_id = d.id
       ${whereSQL}
       ORDER BY e.${safeSortBy} ${safeSortOrder}
       LIMIT :limit OFFSET :offset`,
      { ...params, limit: Number(limit), offset }
    );

    const [countRows] = await pool.query(
      `SELECT COUNT(*) AS total FROM employees e ${whereSQL}`,
      params
    );

    return { rows, total: countRows[0].total };
  },

  async getStats() {
    const [[{ total }]] = await pool.query(`SELECT COUNT(*) AS total FROM employees`);
    const [[{ active }]] = await pool.query(
      `SELECT COUNT(*) AS active FROM employees WHERE status = 'ACTIVE'`
    );
    const [[{ inactive }]] = await pool.query(
      `SELECT COUNT(*) AS inactive FROM employees WHERE status = 'INACTIVE'`
    );
    const [departmentWise] = await pool.query(
      `SELECT d.name AS department, COUNT(e.id) AS count
       FROM departments d LEFT JOIN employees e ON e.department_id = d.id
       GROUP BY d.id, d.name`
    );
    const [recent] = await pool.query(
      `SELECT e.id, e.first_name, e.last_name, e.designation, e.created_at, d.name AS department_name
       FROM employees e LEFT JOIN departments d ON e.department_id = d.id
       ORDER BY e.created_at DESC LIMIT 5`
    );

    return { total, active, inactive, departmentWise, recent };
  },
};

module.exports = EmployeeModel;
