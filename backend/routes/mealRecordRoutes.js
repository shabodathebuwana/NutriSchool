
import express from 'express';

import {
  createMealRecord,
  getMealRecords
} from '../controllers/mealRecordController.js';

import {
  requireAuth,
  requireRole
} from '../middleware/authMiddleware.js';

const router = express.Router();

// Only teachers can enter daily meal counts
router.post(
  '/',
  requireAuth,
  requireRole('teacher'),
  createMealRecord
);

// Logged-in users can view daily meal records
router.get(
  '/',
  requireAuth,
  getMealRecords
);

export default router;
