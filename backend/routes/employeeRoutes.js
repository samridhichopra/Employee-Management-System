const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect, authorize } = require('../middleware/authMiddleware');
const {
  createEmployee, updateEmployee, deleteEmployee, getEmployee, getEmployees,
} = require('../controllers/employeeController');

const router = express.Router();

const employeeValidation = [
  body('first_name').trim().notEmpty().withMessage('First name is required'),
  body('last_name').trim().notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('salary').optional().isFloat({ min: 0 }).withMessage('Salary must be a positive number'),
  body('status').optional().isIn(['ACTIVE', 'INACTIVE']).withMessage('Invalid status'),
];

router.use(protect); // all employee routes require authentication

router.get('/', getEmployees);
router.get('/:id', getEmployee);
router.post('/', authorize('ADMIN'), employeeValidation, validate, createEmployee);
router.put('/:id', authorize('ADMIN'), employeeValidation, validate, updateEmployee);
router.delete('/:id', authorize('ADMIN'), deleteEmployee);

module.exports = router;
