"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyticsService = exports.AnalyticsService = void 0;
const mockDb_1 = require("../utils/mockDb");
class AnalyticsService {
    getDashboardMetrics() {
        const now = new Date();
        const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        // Count total and active users
        const totalUsers = mockDb_1.mockDb.users.length;
        const activeUsers = mockDb_1.mockDb.users.filter((u) => u.status === 'active').length;
        const newUsersThisMonth = mockDb_1.mockDb.users.filter((u) => u.createdAt >= monthAgo).length;
        // User growth over time (last 30 days)
        const userGrowth = [];
        for (let i = 29; i >= 0; i--) {
            const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
            const dateStr = date.toISOString().split('T')[0];
            const count = mockDb_1.mockDb.users.filter((u) => {
                const userDate = new Date(u.createdAt).toISOString().split('T')[0];
                return userDate <= dateStr;
            }).length;
            userGrowth.push({ date: dateStr, count });
        }
        // Users by role
        const usersByRole = mockDb_1.mockDb.roles.map((role) => ({
            role: role.name,
            count: mockDb_1.mockDb.users.filter((u) => u.roleId === role.id).length,
        }));
        // Registrations by source (simulated)
        const registrationsBySource = [
            { source: 'Direct', count: Math.floor(totalUsers * 0.4) },
            { source: 'Referral', count: Math.floor(totalUsers * 0.3) },
            { source: 'Social Media', count: Math.floor(totalUsers * 0.2) },
            { source: 'Other', count: Math.ceil(totalUsers * 0.1) },
        ];
        return {
            totalUsers,
            activeUsers,
            newUsersThisMonth,
            userGrowth,
            usersByRole,
            registrationsBySource,
        };
    }
    getUserAnalytics() {
        const users = mockDb_1.mockDb.users.map((u) => ({
            id: u.id,
            email: u.email,
            name: `${u.firstName} ${u.lastName}`,
            lastLogin: u.lastLogin,
            status: u.status,
            role: mockDb_1.mockDb.roles.find((r) => r.id === u.roleId)?.name || 'Unknown',
        }));
        // Calculate engagement metrics
        const now = new Date();
        const engagementMetrics = {
            activeToday: mockDb_1.mockDb.users.filter((u) => {
                const lastLogin = u.lastLogin ? new Date(u.lastLogin) : null;
                return lastLogin && now.getTime() - lastLogin.getTime() < 24 * 60 * 60 * 1000;
            }).length,
            activeThisWeek: mockDb_1.mockDb.users.filter((u) => {
                const lastLogin = u.lastLogin ? new Date(u.lastLogin) : null;
                return lastLogin && now.getTime() - lastLogin.getTime() < 7 * 24 * 60 * 60 * 1000;
            }).length,
            activeThisMonth: mockDb_1.mockDb.users.filter((u) => {
                const lastLogin = u.lastLogin ? new Date(u.lastLogin) : null;
                return lastLogin && now.getTime() - lastLogin.getTime() < 30 * 24 * 60 * 60 * 1000;
            }).length,
        };
        // Login frequency distribution
        const loginFrequency = {
            daily: Math.floor(engagementMetrics.activeToday * 0.6),
            weekly: Math.floor(engagementMetrics.activeThisWeek * 0.3),
            monthly: Math.floor(engagementMetrics.activeThisMonth * 0.1),
        };
        return {
            users,
            engagementMetrics,
            loginFrequency,
        };
    }
    getSystemMetrics() {
        return {
            uptime: Math.random() * 99.9 + 0.1, // 0.1% to 100%
            apiResponseTime: Math.floor(Math.random() * 200) + 10, // 10-210ms
            errorRate: Math.random() * 5, // 0-5%
            databaseQueryTime: Math.floor(Math.random() * 100) + 5, // 5-105ms
            timestamp: new Date(),
        };
    }
    getActivityLogs(limit = 100) {
        return mockDb_1.mockDb.activityLogs.slice(-limit);
    }
    getRecentActivity(limit = 20) {
        const recentLogs = mockDb_1.mockDb.activityLogs.slice(-limit).reverse();
        return recentLogs.map((log) => {
            const user = mockDb_1.mockDb.users.find((u) => u.id === log.userId);
            return {
                id: log.id,
                user: user ? `${user.firstName} ${user.lastName}` : 'Unknown',
                action: log.action,
                resource: log.resource,
                timestamp: log.timestamp,
                details: log.details,
            };
        });
    }
}
exports.AnalyticsService = AnalyticsService;
exports.analyticsService = new AnalyticsService();
//# sourceMappingURL=analytics.service.js.map