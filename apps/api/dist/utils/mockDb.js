"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.mockDb = void 0;
exports.initializeMockDb = initializeMockDb;
exports.getUserById = getUserById;
exports.getUserByEmail = getUserByEmail;
exports.getRoleById = getRoleById;
exports.getPermissionById = getPermissionById;
exports.addActivityLog = addActivityLog;
exports.getActivityLogsByUserId = getActivityLogsByUserId;
const uuid_1 = require("uuid");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
// Mock database store
exports.mockDb = {
    users: [],
    roles: [],
    permissions: [],
    activityLogs: [],
    invalidatedTokens: new Set(),
};
// Initialize with default data
async function initializeMockDb() {
    // Create default permissions
    const permissions = [
        {
            id: (0, uuid_1.v4)(),
            name: 'user.read',
            description: 'Read user information',
            resource: 'users',
            action: 'read',
        },
        {
            id: (0, uuid_1.v4)(),
            name: 'user.create',
            description: 'Create new users',
            resource: 'users',
            action: 'create',
        },
        {
            id: (0, uuid_1.v4)(),
            name: 'user.update',
            description: 'Update user information',
            resource: 'users',
            action: 'update',
        },
        {
            id: (0, uuid_1.v4)(),
            name: 'user.delete',
            description: 'Delete users',
            resource: 'users',
            action: 'delete',
        },
        {
            id: (0, uuid_1.v4)(),
            name: 'role.read',
            description: 'Read role information',
            resource: 'roles',
            action: 'read',
        },
        {
            id: (0, uuid_1.v4)(),
            name: 'role.create',
            description: 'Create new roles',
            resource: 'roles',
            action: 'create',
        },
        {
            id: (0, uuid_1.v4)(),
            name: 'role.update',
            description: 'Update role information',
            resource: 'roles',
            action: 'update',
        },
        {
            id: (0, uuid_1.v4)(),
            name: 'role.delete',
            description: 'Delete roles',
            resource: 'roles',
            action: 'delete',
        },
        {
            id: (0, uuid_1.v4)(),
            name: 'analytics.read',
            description: 'View analytics',
            resource: 'analytics',
            action: 'read',
        },
    ];
    exports.mockDb.permissions = permissions;
    // Create default roles
    const adminRole = {
        id: (0, uuid_1.v4)(),
        name: 'Admin',
        description: 'Administrator with full access',
        permissions: permissions.map((p) => p.id),
        createdAt: new Date(),
        updatedAt: new Date(),
    };
    const managerRole = {
        id: (0, uuid_1.v4)(),
        name: 'Manager',
        description: 'Manager with user management access',
        permissions: permissions
            .filter((p) => p.resource === 'users' || p.resource === 'analytics')
            .map((p) => p.id),
        createdAt: new Date(),
        updatedAt: new Date(),
    };
    const userRole = {
        id: (0, uuid_1.v4)(),
        name: 'User',
        description: 'Regular user with limited access',
        permissions: permissions
            .filter((p) => p.name === 'user.read' || p.name === 'analytics.read')
            .map((p) => p.id),
        createdAt: new Date(),
        updatedAt: new Date(),
    };
    exports.mockDb.roles = [adminRole, managerRole, userRole];
    // Create default admin user
    const hashedPassword = await bcryptjs_1.default.hash('admin123', 10);
    const adminUser = {
        id: (0, uuid_1.v4)(),
        email: 'admin@example.com',
        firstName: 'Admin',
        lastName: 'User',
        password: hashedPassword,
        roleId: adminRole.id,
        status: 'active',
        lastLogin: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
    };
    // Create sample users
    const sampleUsers = [];
    for (let i = 1; i <= 10; i++) {
        const hashedPwd = await bcryptjs_1.default.hash('password123', 10);
        sampleUsers.push({
            id: (0, uuid_1.v4)(),
            email: `user${i}@example.com`,
            firstName: `User`,
            lastName: `${i}`,
            password: hashedPwd,
            roleId: i % 2 === 0 ? managerRole.id : userRole.id,
            status: i % 3 === 0 ? 'inactive' : 'active',
            lastLogin: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
            createdAt: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(),
        });
    }
    exports.mockDb.users = [adminUser, ...sampleUsers];
}
function getUserById(id) {
    return exports.mockDb.users.find((u) => u.id === id);
}
function getUserByEmail(email) {
    return exports.mockDb.users.find((u) => u.email === email);
}
function getRoleById(id) {
    return exports.mockDb.roles.find((r) => r.id === id);
}
function getPermissionById(id) {
    return exports.mockDb.permissions.find((p) => p.id === id);
}
function addActivityLog(log) {
    const newLog = {
        ...log,
        id: (0, uuid_1.v4)(),
    };
    exports.mockDb.activityLogs.push(newLog);
    return newLog;
}
function getActivityLogsByUserId(userId, limit = 50) {
    return exports.mockDb.activityLogs.filter((log) => log.userId === userId).slice(-limit);
}
//# sourceMappingURL=mockDb.js.map