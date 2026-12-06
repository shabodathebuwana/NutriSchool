
import express from 'express';

import {
  createComment,
  getComments
} from '../controllers/commentController.js';

import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', requireAuth, createComment);

router.get('/', requireAuth, getComments);

export default router;
