import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
export declare class AnalyticsController {
    getDashboardMetrics(req: AuthRequest, res: Response): Promise<void>;
    getUserAnalytics(req: AuthRequest, res: Response): Promise<void>;
    getSystemMetrics(req: AuthRequest, res: Response): Promise<void>;
    getActivityLogs(req: AuthRequest, res: Response): Promise<void>;
    getRecentActivity(req: AuthRequest, res: Response): Promise<void>;
}
export declare const analyticsController: AnalyticsController;
//# sourceMappingURL=analytics.controller.d.ts.map