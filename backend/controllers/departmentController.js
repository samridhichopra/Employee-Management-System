const DepartmentModel = require('../models/departmentModel');

const createDepartment = async (req, res, next) => {
  try {
    const existing = await DepartmentModel.findByName(req.body.name);
    if (existing) {
      return res.status(409).json({ success: false, message: 'Department already exists' });
    }
    const id = await DepartmentModel.create(req.body);
    const department = await DepartmentModel.findById(id);
    res.status(201).json({ success: true, message: 'Department created', data: department });
  } catch (err) {
    next(err);
  }
};

const updateDepartment = async (req, res, next) => {
  try {
    const existing = await DepartmentModel.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Department not found' });
    }
    await DepartmentModel.update(req.params.id, req.body);
    const updated = await DepartmentModel.findById(req.params.id);
    res.json({ success: true, message: 'Department updated', data: updated });
  } catch (err) {
    next(err);
  }
};

const deleteDepartment = async (req, res, next) => {
  try {
    const existing = await DepartmentModel.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Department not found' });
    }
    await DepartmentModel.delete(req.params.id);
    res.json({ success: true, message: 'Department deleted' });
  } catch (err) {
    next(err);
  }
};

const getDepartments = async (req, res, next) => {
  try {
    const departments = await DepartmentModel.findAll();
    res.json({ success: true, data: departments });
  } catch (err) {
    next(err);
  }
};

const getDepartment = async (req, res, next) => {
  try {
    const department = await DepartmentModel.findById(req.params.id);
    if (!department) {
      return res.status(404).json({ success: false, message: 'Department not found' });
    }
    res.json({ success: true, data: department });
  } catch (err) {
    next(err);
  }
};

// @route POST /api/departments/:id/assign  { employeeIds: [1,2,3] }
const assignEmployees = async (req, res, next) => {
  try {
    const { employeeIds } = req.body;
    const department = await DepartmentModel.findById(req.params.id);
    if (!department) {
      return res.status(404).json({ success: false, message: 'Department not found' });
    }
    await DepartmentModel.assignEmployees(req.params.id, employeeIds);
    res.json({ success: true, message: 'Employees assigned to department' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createDepartment, updateDepartment, deleteDepartment,
  getDepartments, getDepartment, assignEmployees,
};
