
import express from 'express';

import {
  createNutritionRecommendation,
  getNutritionRecommendations
} from '../controllers/nutritionController.js';

import {
  requireAuth,
  requireRole
} from '../middleware/authMiddleware.js';

const router = express.Router();

// Only Nutrition Officers can create recommendations and menus
router.post(
  '/',
  requireAuth,
  requireRole('nutrition_officer'),
  createNutritionRecommendation
);

// Logged-in users can view active nutrition information
router.get(
  '/',
  requireAuth,
  getNutritionRecommendations
);

export default router;
