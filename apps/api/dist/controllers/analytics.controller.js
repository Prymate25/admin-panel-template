"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyticsController = exports.AnalyticsController = void 0;
const analytics_service_1 = require("../services/analytics.service");
class AnalyticsController {
    async getDashboardMetrics(req, res) {
        try {
            const metrics = analytics_service_1.analyticsService.getDashboardMetrics();
            res.json(metrics);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    async getUserAnalytics(req, res) {
        try {
            const analytics = analytics_service_1.analyticsService.getUserAnalytics();
            res.json(analytics);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    async getSystemMetrics(req, res) {
        try {
            const metrics = analytics_service_1.analyticsService.getSystemMetrics();
            res.json(metrics);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    async getActivityLogs(req, res) {
        try {
            const limit = parseInt(req.query.limit) || 100;
            const logs = analytics_service_1.analyticsService.getActivityLogs(limit);
            res.json(logs);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    async getRecentActivity(req, res) {
        try {
            const limit = parseInt(req.query.limit) || 20;
            const activity = analytics_service_1.analyticsService.getRecentActivity(limit);
            res.json(activity);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}
exports.AnalyticsController = AnalyticsController;
exports.analyticsController = new AnalyticsController();
//# sourceMappingURL=analytics.controller.js.map