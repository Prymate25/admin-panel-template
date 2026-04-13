"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = exports.UserService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const uuid_1 = require("uuid");
const mockDb_1 = require("../utils/mockDb");
class UserService {
    async getAllUsers(page = 1, pageSize = 10, search, roleId, status) {
        let users = [...mockDb_1.mockDb.users];
        // Filter by search term
        if (search) {
            const searchLower = search.toLowerCase();
            users = users.filter((u) => u.email.toLowerCase().includes(searchLower) ||
                u.firstName.toLowerCase().includes(searchLower) ||
                u.lastName.toLowerCase().includes(searchLower));
        }
        // Filter by role
        if (roleId) {
            users = users.filter((u) => u.roleId === roleId);
        }
        // Filter by status
        if (status) {
            users = users.filter((u) => u.status === status);
        }
        const total = users.length;
        const totalPages = Math.ceil(total / pageSize);
        const startIndex = (page - 1) * pageSize;
        const paginatedUsers = users.slice(startIndex, startIndex + pageSize);
        // Remove passwords from response
        const usersWithoutPassword = paginatedUsers.map(({ password, ...user }) => user);
        return {
            data: usersWithoutPassword,
            total,
            page,
            pageSize,
            totalPages,
        };
    }
    async getUserById(id) {
        const user = (0, mockDb_1.getUserById)(id);
        if (!user) {
            return null;
        }
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }
    async createUser(data) {
        // Check if email already exists
        if (mockDb_1.mockDb.users.find((u) => u.email === data.email)) {
            throw new Error('Email already exists');
        }
        // Check if role exists
        if (!(0, mockDb_1.getRoleById)(data.roleId)) {
            throw new Error('Role not found');
        }
        const hashedPassword = await bcryptjs_1.default.hash(data.password, 10);
        const newUser = {
            id: (0, uuid_1.v4)(),
            email: data.email,
            firstName: data.firstName,
            lastName: data.lastName,
            password: hashedPassword,
            roleId: data.roleId,
            status: 'active',
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        mockDb_1.mockDb.users.push(newUser);
        const { password, ...userWithoutPassword } = newUser;
        return userWithoutPassword;
    }
    async updateUser(id, data) {
        const user = (0, mockDb_1.getUserById)(id);
        if (!user) {
            throw new Error('User not found');
        }
        if (data.roleId && !(0, mockDb_1.getRoleById)(data.roleId)) {
            throw new Error('Role not found');
        }
        Object.assign(user, data, { updatedAt: new Date() });
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }
    async deleteUser(id) {
        const index = mockDb_1.mockDb.users.findIndex((u) => u.id === id);
        if (index === -1) {
            throw new Error('User not found');
        }
        mockDb_1.mockDb.users.splice(index, 1);
    }
    async changeUserPassword(userId, newPassword) {
        const user = (0, mockDb_1.getUserById)(userId);
        if (!user) {
            throw new Error('User not found');
        }
        user.password = await bcryptjs_1.default.hash(newPassword, 10);
        user.updatedAt = new Date();
    }
    async getUserActivityLog(userId, limit = 50) {
        return (0, mockDb_1.getActivityLogsByUserId)(userId, limit);
    }
    async bulkDeleteUsers(userIds) {
        for (const id of userIds) {
            const index = mockDb_1.mockDb.users.findIndex((u) => u.id === id);
            if (index !== -1) {
                mockDb_1.mockDb.users.splice(index, 1);
            }
        }
    }
    async bulkUpdateUserRole(userIds, roleId) {
        if (!(0, mockDb_1.getRoleById)(roleId)) {
            throw new Error('Role not found');
        }
        for (const id of userIds) {
            const user = (0, mockDb_1.getUserById)(id);
            if (user) {
                user.roleId = roleId;
                user.updatedAt = new Date();
            }
        }
    }
}
exports.UserService = UserService;
exports.userService = new UserService();
//# sourceMappingURL=user.service.js.map