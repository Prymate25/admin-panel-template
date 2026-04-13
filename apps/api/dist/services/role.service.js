"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roleService = exports.RoleService = void 0;
const uuid_1 = require("uuid");
const mockDb_1 = require("../utils/mockDb");
class RoleService {
    getAllRoles() {
        return mockDb_1.mockDb.roles;
    }
    getRoleById(id) {
        return (0, mockDb_1.getRoleById)(id) || null;
    }
    createRole(data) {
        // Check if role name already exists
        if (mockDb_1.mockDb.roles.find((r) => r.name === data.name)) {
            throw new Error('Role name already exists');
        }
        // Validate permissions
        for (const permId of data.permissions) {
            if (!(0, mockDb_1.getPermissionById)(permId)) {
                throw new Error(`Permission ${permId} not found`);
            }
        }
        const newRole = {
            id: (0, uuid_1.v4)(),
            name: data.name,
            description: data.description,
            permissions: data.permissions,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        mockDb_1.mockDb.roles.push(newRole);
        return newRole;
    }
    updateRole(id, data) {
        const role = (0, mockDb_1.getRoleById)(id);
        if (!role) {
            throw new Error('Role not found');
        }
        // Check if new name already exists
        if (data.name && data.name !== role.name) {
            if (mockDb_1.mockDb.roles.find((r) => r.name === data.name)) {
                throw new Error('Role name already exists');
            }
        }
        // Validate permissions
        if (data.permissions) {
            for (const permId of data.permissions) {
                if (!(0, mockDb_1.getPermissionById)(permId)) {
                    throw new Error(`Permission ${permId} not found`);
                }
            }
        }
        Object.assign(role, data, { updatedAt: new Date() });
        return role;
    }
    deleteRole(id) {
        const index = mockDb_1.mockDb.roles.findIndex((r) => r.id === id);
        if (index === -1) {
            throw new Error('Role not found');
        }
        // Prevent deletion of default roles
        const role = mockDb_1.mockDb.roles[index];
        if (['Admin', 'Manager', 'User'].includes(role.name)) {
            throw new Error('Cannot delete default roles');
        }
        mockDb_1.mockDb.roles.splice(index, 1);
    }
    getAllPermissions() {
        return mockDb_1.mockDb.permissions;
    }
    getPermissionsByRoleId(roleId) {
        const role = (0, mockDb_1.getRoleById)(roleId);
        if (!role) {
            return [];
        }
        return mockDb_1.mockDb.permissions.filter((p) => role.permissions.includes(p.id));
    }
}
exports.RoleService = RoleService;
exports.roleService = new RoleService();
//# sourceMappingURL=role.service.js.map