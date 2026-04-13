"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const analytics_controller_1 = require("../controllers/analytics.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
// All analytics routes require authentication
router.use(auth_middleware_1.authMiddleware);
router.get('/dashboard', (req, res) => analytics_controller_1.analyticsController.getDashboardMetrics(req, res));
router.get('/users', (req, res) => analytics_controller_1.analyticsController.getUserAnalytics(req, res));
router.get('/system', (req, res) => analytics_controller_1.analyticsController.getSystemMetrics(req, res));
router.get('/activity', (req, res) => analytics_controller_1.analyticsController.getActivityLogs(req, res));
router.get('/recent-activity', (req, res) => analytics_controller_1.analyticsController.getRecentActivity(req, res));
exports.default = router;
//# sourceMappingURL=analytics.routes.js.map