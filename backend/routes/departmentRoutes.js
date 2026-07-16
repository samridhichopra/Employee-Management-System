const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect, authorize } = require('../middleware/authMiddleware');
const {
  createDepartment, updateDepartment, deleteDepartment,
  getDepartments, getDepartment, assignEmployees,
} = require('../controllers/departmentController');

const router = express.Router();

const departmentValidation = [
  body('name').trim().notEmpty().withMessage('Department name is required'),
];

router.use(protect);

router.get('/', getDepartments);
router.get('/:id', getDepartment);
router.post('/', authorize('ADMIN'), departmentValidation, validate, createDepartment);
router.put('/:id', authorize('ADMIN'), departmentValidation, validate, updateDepartment);
router.delete('/:id', authorize('ADMIN'), deleteDepartment);
router.post('/:id/assign', authorize('ADMIN'), assignEmployees);

module.exports = router;
