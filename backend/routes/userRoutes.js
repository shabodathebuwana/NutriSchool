
import express from 'express';

import {
  createUser,
  getUsers,
  updateUser,
  updateUserStatus,
  getActiveSuppliers,
} from '../controllers/userController.js';

import {
  requireAuth,
  requireRole,
} from '../middleware/authMiddleware.js';

const router = express.Router();

// Admin and Principal can view active suppliers
router.get(
  '/suppliers',
  requireAuth,
  requireRole('admin', 'principal'),
  getActiveSuppliers
);

// Admin creates users
router.post(
  '/',
  requireAuth,
  requireRole('admin'),
  createUser
);

// Admin views all users
router.get(
  '/',
  requireAuth,
  requireRole('admin'),
  getUsers
);

// Admin edits users
router.put(
  '/:id',
  requireAuth,
  requireRole('admin'),
  updateUser
);

// Admin activates or deactivates users
router.patch(
  '/:id/status',
  requireAuth,
  requireRole('admin'),
  updateUserStatus
);

export default router;
