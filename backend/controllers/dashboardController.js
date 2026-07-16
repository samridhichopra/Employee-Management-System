const EmployeeModel = require('../models/employeeModel');

// @route GET /api/dashboard/stats
const getDashboardStats = async (req, res, next) => {
  try {
    const stats = await EmployeeModel.getStats();
    res.json({ success: true, data: stats });
  } catch (err) {
    next(err);
  }
};

module.exports = { getDashboardStats };
