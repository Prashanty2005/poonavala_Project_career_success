import { Router } from 'express';
import {
  getAllStudents,
  getHighRiskStudents,
  getStudentById,
} from '../controllers/studentController';

const router = Router();

// GET /api/students
// Get all students, used for the Student Profiles table view
router.get('/', getAllStudents);

// GET /api/students/alerts
// Get only students with a 'HIGH' risk score, for the Risk Alerts page
router.get('/alerts', getHighRiskStudents);

// GET /api/students/:id
// Get a specific student, including their nested Predictions and RiskFactors
router.get('/:id', getStudentById);

export default router;
