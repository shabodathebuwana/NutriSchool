
import express from 'express';

import {
  createMeal,
  getMeals,
} from '../controllers/mealController.js';

import {
  requireAuth,
  requireRole,
} from '../middleware/authMiddleware.js';

const router = express.Router();

// Teachers can create meal records
router.post(
  '/',
  requireAuth,
  requireRole('teacher'),
  createMeal
);

// All logged-in users can view meal records
router.get(
  '/',
  requireAuth,
  getMeals
);

export default router;
