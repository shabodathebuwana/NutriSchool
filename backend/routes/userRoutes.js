
import express from 'express';

import {
  createUser,
  getUsers,
  updateUser,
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

// Only Admin can view users
router.get(
  '/',
  requireAuth,
  requireRole('admin'),
  getUsers
);

// Only Admin can edit users
router.put(
  '/:id',
  requireAuth,
  requireRole('admin'),
  updateUser
);

export default router;
