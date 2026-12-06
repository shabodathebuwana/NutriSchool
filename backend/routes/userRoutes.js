
import express from 'express';

import {
  createUser,
  getUsers,
} from '../controllers/userController.js';

import {
  requireAuth,
  requireRole,
} from '../middleware/authMiddleware.js';

const router = express.Router();

// Only Admin can create users
router.post(
  '/',
  requireAuth,
  requireRole('admin'),
  createUser
);

// Only Admin can view all users
router.get(
  '/',
  requireAuth,
  requireRole('admin'),
  getUsers
);

export default router;
