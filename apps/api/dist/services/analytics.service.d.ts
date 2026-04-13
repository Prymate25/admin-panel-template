import { AnalyticsData, SystemMetrics, ActivityLog } from '../types/index';
export declare class AnalyticsService {
    getDashboardMetrics(): AnalyticsData;
    getUserAnalytics(): {
        users: {
            id: string;
            email: string;
            name: string;
            lastLogin: Date;
            status: "active" | "inactive" | "suspended";
            role: string;
        }[];
        engagementMetrics: {
            activeToday: number;
            activeThisWeek: number;
            activeThisMonth: number;
        };
        loginFrequency: {
            daily: number;
            weekly: number;
            monthly: number;
        };
    };
    getSystemMetrics(): SystemMetrics;
    getActivityLogs(limit?: number): ActivityLog[];
    getRecentActivity(limit?: number): {
        id: string;
        user: string;
        action: string;
        resource: string;
        timestamp: Date;
        details: Record<string, any>;
    }[];
}
export declare const analyticsService: AnalyticsService;
//# sourceMappingURL=analytics.service.d.ts.map