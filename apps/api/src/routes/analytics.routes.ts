import { Router } from 'express';
import { analyticsController } from '../controllers/analytics.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// All analytics routes require authentication
router.use(authMiddleware);

router.get('/dashboard', (req, res) => analyticsController.getDashboardMetrics(req, res));
router.get('/users', (req, res) => analyticsController.getUserAnalytics(req, res));
router.get('/system', (req, res) => analyticsController.getSystemMetrics(req, res));
router.get('/activity', (req, res) => analyticsController.getActivityLogs(req, res));
router.get('/recent-activity', (req, res) => analyticsController.getRecentActivity(req, res));

export default router;
