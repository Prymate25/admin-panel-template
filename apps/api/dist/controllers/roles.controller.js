"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rolesController = exports.RolesController = void 0;
const role_service_1 = require("../services/role.service");
const mockDb_1 = require("../utils/mockDb");
class RolesController {
    async getAllRoles(req, res) {
        try {
            const roles = role_service_1.roleService.getAllRoles();
            res.json(roles);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    async getRoleById(req, res) {
        try {
            const { id } = req.params;
            const role = role_service_1.roleService.getRoleById(id);
            if (!role) {
                return res.status(404).json({ message: 'Role not found' });
            }
            res.json(role);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    async createRole(req, res) {
        try {
            const { name, description, permissions } = req.body;
            if (!name || !description || !Array.isArray(permissions)) {
                return res.status(400).json({ message: 'Missing required fields' });
            }
            const role = role_service_1.roleService.createRole({
                name,
                description,
                permissions,
            });
            // Log activity
            if (req.user) {
                (0, mockDb_1.addActivityLog)({
                    userId: req.user.id,
                    action: 'create',
                    resource: 'roles',
                    timestamp: new Date(),
                    details: { createdRoleId: role.id },
                });
            }
            res.status(201).json(role);
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
    async updateRole(req, res) {
        try {
            const { id } = req.params;
            const { name, description, permissions } = req.body;
            const role = role_service_1.roleService.updateRole(id, {
                name,
                description,
                permissions,
            });
            // Log activity
            if (req.user) {
                (0, mockDb_1.addActivityLog)({
                    userId: req.user.id,
                    action: 'update',
                    resource: 'roles',
                    timestamp: new Date(),
                    details: { updatedRoleId: id },
                });
            }
            res.json(role);
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
    async deleteRole(req, res) {
        try {
            const { id } = req.params;
            role_service_1.roleService.deleteRole(id);
            // Log activity
            if (req.user) {
                (0, mockDb_1.addActivityLog)({
                    userId: req.user.id,
                    action: 'delete',
                    resource: 'roles',
                    timestamp: new Date(),
                    details: { deletedRoleId: id },
                });
            }
            res.json({ message: 'Role deleted successfully' });
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
    async getAllPermissions(req, res) {
        try {
            const permissions = role_service_1.roleService.getAllPermissions();
            res.json(permissions);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    async getPermissionsByRoleId(req, res) {
        try {
            const { id } = req.params;
            const permissions = role_service_1.roleService.getPermissionsByRoleId(id);
            if (permissions.length === 0) {
                return res.status(404).json({ message: 'Role not found or has no permissions' });
            }
            res.json(permissions);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}
exports.RolesController = RolesController;
exports.rolesController = new RolesController();
//# sourceMappingURL=roles.controller.js.map