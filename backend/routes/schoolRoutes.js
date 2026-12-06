
import express from 'express';

import {
  saveSchool,
  getSchool,
} from '../controllers/schoolController.js';

import {
  requireAuth,
  requireRole,
} from '../middleware/authMiddleware.js';

const router = express.Router();

// Only Admin can save or update school details
router.put(
  '/',
  requireAuth,
  requireRole('admin'),
  saveSchool
);

// Logged-in users can view school details
router.get(
  '/',
  requireAuth,
  getSchool
);

export default router;
