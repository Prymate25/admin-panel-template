import { api } from './api';
import { AnalyticsData, SystemMetrics, ActivityLog } from '../types/index';

export class AnalyticsService {
  async getDashboardMetrics(): Promise<AnalyticsData> {
    const response = await api.get<AnalyticsData>('/analytics/dashboard');
    return response.data;
  }

  async getUserAnalytics(): Promise<any> {
    const response = await api.get('/analytics/users');
    return response.data;
  }

  async getSystemMetrics(): Promise<SystemMetrics> {
    const response = await api.get<SystemMetrics>('/analytics/system');
    return response.data;
  }

  async getActivityLogs(limit: number = 100): Promise<ActivityLog[]> {
    const response = await api.get<ActivityLog[]>(`/analytics/activity?limit=${limit}`);
    return response.data;
  }

  async getRecentActivity(limit: number = 20): Promise<any[]> {
    const response = await api.get(`/analytics/recent-activity?limit=${limit}`);
    return response.data;
  }
}

export const analyticsService = new AnalyticsService();
