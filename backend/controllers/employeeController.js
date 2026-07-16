const EmployeeModel = require('../models/employeeModel');

// @route POST /api/employees
const createEmployee = async (req, res, next) => {
  try {
    const existing = await EmployeeModel.findByEmail(req.body.email);
    if (existing) {
      return res.status(409).json({ success: false, message: 'Employee email already exists' });
    }
    const id = await EmployeeModel.create(req.body, req.user.id);
    const employee = await EmployeeModel.findById(id);
    res.status(201).json({ success: true, message: 'Employee created', data: employee });
  } catch (err) {
    next(err);
  }
};

// @route PUT /api/employees/:id
const updateEmployee = async (req, res, next) => {
  try {
    const existing = await EmployeeModel.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }
    await EmployeeModel.update(req.params.id, req.body);
    const updated = await EmployeeModel.findById(req.params.id);
    res.json({ success: true, message: 'Employee updated', data: updated });
  } catch (err) {
    next(err);
  }
};

// @route DELETE /api/employees/:id
const deleteEmployee = async (req, res, next) => {
  try {
    const existing = await EmployeeModel.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }
    await EmployeeModel.delete(req.params.id);
    res.json({ success: true, message: 'Employee deleted' });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/employees/:id
const getEmployee = async (req, res, next) => {
  try {
    const employee = await EmployeeModel.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }
    res.json({ success: true, data: employee });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/employees?search=&department_id=&status=&sortBy=&sortOrder=&page=&limit=
const getEmployees = async (req, res, next) => {
  try {
    const { search, department_id, status, sortBy, sortOrder, page = 1, limit = 10 } = req.query;
    const { rows, total } = await EmployeeModel.findAll({
      search, department_id, status, sortBy, sortOrder, page, limit,
    });

    res.json({
      success: true,
      data: rows,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { createEmployee, updateEmployee, deleteEmployee, getEmployee, getEmployees };
