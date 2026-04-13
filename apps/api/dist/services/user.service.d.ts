import { User, PaginatedResponse, ActivityLog } from '../types/index';
export declare class UserService {
    getAllUsers(page?: number, pageSize?: number, search?: string, roleId?: string, status?: string): Promise<PaginatedResponse<User>>;
    getUserById(id: string): Promise<User | null>;
    createUser(data: {
        email: string;
        firstName: string;
        lastName: string;
        password: string;
        roleId: string;
    }): Promise<User>;
    updateUser(id: string, data: Partial<{
        firstName: string;
        lastName: string;
        status: 'active' | 'inactive' | 'suspended';
        roleId: string;
    }>): Promise<User>;
    deleteUser(id: string): Promise<void>;
    changeUserPassword(userId: string, newPassword: string): Promise<void>;
    getUserActivityLog(userId: string, limit?: number): Promise<ActivityLog[]>;
    bulkDeleteUsers(userIds: string[]): Promise<void>;
    bulkUpdateUserRole(userIds: string[], roleId: string): Promise<void>;
}
export declare const userService: UserService;
//# sourceMappingURL=user.service.d.ts.map