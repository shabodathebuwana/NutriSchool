
import express from 'express';

import {
  createGrades,
  getGrades,
} from '../controllers/gradeController.js';

import {
  requireAuth,
  requireRole,
} from '../middleware/authMiddleware.js';

const router = express.Router();

// Only Admin can create grades
router.post(
  '/setup',
  requireAuth,
  requireRole('admin'),
  createGrades
);

// Logged-in users can view grades
router.get(
  '/',
  requireAuth,
  getGrades
);

export default router;
