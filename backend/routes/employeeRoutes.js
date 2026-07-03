import express from 'express';
import {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  getStats,
} from '../controllers/employeeController.js';
import { protect } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.get('/stats', protect, getStats);
router.post('/', protect, upload.single('profilePhoto'), createEmployee);
router.get('/', protect, getEmployees);
router.get('/:id', protect, getEmployeeById);
router.put('/:id', protect, upload.single('profilePhoto'), updateEmployee);
router.delete('/:id', protect, deleteEmployee);

export default router;
