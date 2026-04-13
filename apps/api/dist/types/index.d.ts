export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    password?: string;
    roleId: string;
    status: 'active' | 'inactive' | 'suspended';
    lastLogin?: Date;
    createdAt: Date;
    updatedAt: Date;
}
export interface Role {
    id: string;
    name: string;
    description: string;
    permissions: string[];
    createdAt: Date;
    updatedAt: Date;
}
export interface Permission {
    id: string;
    name: string;
    description: string;
    resource: string;
    action: string;
}
export interface AuthPayload {
    id: string;
    email: string;
    roleId: string;
}
export interface LoginRequest {
    email: string;
    password: string;
}
export interface RegisterRequest {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
}
export interface AuthResponse {
    token: string;
    refreshToken: string;
    user: Omit<User, 'password'>;
}
export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
}
export interface ActivityLog {
    id: string;
    userId: string;
    action: string;
    resource: string;
    timestamp: Date;
    details?: Record<string, any>;
}
export interface AnalyticsData {
    totalUsers: number;
    activeUsers: number;
    newUsersThisMonth: number;
    userGrowth: Array<{
        date: string;
        count: number;
    }>;
    usersByRole: Array<{
        role: string;
        count: number;
    }>;
    registrationsBySource: Array<{
        source: string;
        count: number;
    }>;
}
export interface SystemMetrics {
    uptime: number;
    apiResponseTime: number;
    errorRate: number;
    databaseQueryTime: number;
    timestamp: Date;
}
//# sourceMappingURL=index.d.ts.map