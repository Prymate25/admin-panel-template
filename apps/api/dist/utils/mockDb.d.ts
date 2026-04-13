import { User, Role, Permission, ActivityLog } from '../types/index';
export declare const mockDb: {
    users: User[];
    roles: Role[];
    permissions: Permission[];
    activityLogs: ActivityLog[];
    invalidatedTokens: Set<string>;
};
export declare function initializeMockDb(): Promise<void>;
export declare function getUserById(id: string): User | undefined;
export declare function getUserByEmail(email: string): User | undefined;
export declare function getRoleById(id: string): Role | undefined;
export declare function getPermissionById(id: string): Permission | undefined;
export declare function addActivityLog(log: Omit<ActivityLog, 'id'>): ActivityLog;
export declare function getActivityLogsByUserId(userId: string, limit?: number): ActivityLog[];
//# sourceMappingURL=mockDb.d.ts.map