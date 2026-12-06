import express from 'express';

import {
  generateMonthlyReports,
  getMonthlyReports,
  approveMonthlyReport,
  downloadMonthlyReport,
  shareMonthlyReport
} from '../controllers/monthlyReportController.js';

import {
  requireAuth,
  requireRole
} from '../middleware/authMiddleware.js';

const router = express.Router();

router.post(
  '/generate',
  requireAuth,
  requireRole('admin'),
  generateMonthlyReports
);

router.get(
  '/',
  requireAuth,
  requireRole('admin', 'principal', 'teacher', 'supplier'),
  getMonthlyReports
);

router.patch(
  '/:id/share',
  requireAuth,
  requireRole('admin', 'principal'),
  shareMonthlyReport
);

router.patch(
  '/:id/approve',
  requireAuth,
  requireRole('principal'),
  approveMonthlyReport
);

router.get(
  '/:id/download',
  requireAuth,
  requireRole('admin', 'principal', 'teacher', 'supplier'),
  downloadMonthlyReport
);

export default router;