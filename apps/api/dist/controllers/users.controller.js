"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.usersController = exports.UsersController = void 0;
const user_service_1 = require("../services/user.service");
const mockDb_1 = require("../utils/mockDb");
class UsersController {
    async getAllUsers(req, res) {
        try {
            const page = parseInt(req.query.page) || 1;
            const pageSize = parseInt(req.query.pageSize) || 10;
            const search = req.query.search;
            const roleId = req.query.roleId;
            const status = req.query.status;
            const result = await user_service_1.userService.getAllUsers(page, pageSize, search, roleId, status);
            res.json(result);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    async getUserById(req, res) {
        try {
            const { id } = req.params;
            const user = await user_service_1.userService.getUserById(id);
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.json(user);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    async createUser(req, res) {
        try {
            const { email, firstName, lastName, password, roleId } = req.body;
            if (!email || !firstName || !lastName || !password || !roleId) {
                return res.status(400).json({ message: 'Missing required fields' });
            }
            const user = await user_service_1.userService.createUser({
                email,
                firstName,
                lastName,
                password,
                roleId,
            });
            // Log activity
            if (req.user) {
                (0, mockDb_1.addActivityLog)({
                    userId: req.user.id,
                    action: 'create',
                    resource: 'users',
                    timestamp: new Date(),
                    details: { createdUserId: user.id },
                });
            }
            res.status(201).json(user);
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
    async updateUser(req, res) {
        try {
            const { id } = req.params;
            const { firstName, lastName, status, roleId } = req.body;
            const user = await user_service_1.userService.updateUser(id, {
                firstName,
                lastName,
                status,
                roleId,
            });
            // Log activity
            if (req.user) {
                (0, mockDb_1.addActivityLog)({
                    userId: req.user.id,
                    action: 'update',
                    resource: 'users',
                    timestamp: new Date(),
                    details: { updatedUserId: id },
                });
            }
            res.json(user);
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
    async deleteUser(req, res) {
        try {
            const { id } = req.params;
            await user_service_1.userService.deleteUser(id);
            // Log activity
            if (req.user) {
                (0, mockDb_1.addActivityLog)({
                    userId: req.user.id,
                    action: 'delete',
                    resource: 'users',
                    timestamp: new Date(),
                    details: { deletedUserId: id },
                });
            }
            res.json({ message: 'User deleted successfully' });
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
    async changeUserPassword(req, res) {
        try {
            const { id } = req.params;
            const { newPassword } = req.body;
            if (!newPassword) {
                return res.status(400).json({ message: 'New password required' });
            }
            await user_service_1.userService.changeUserPassword(id, newPassword);
            res.json({ message: 'Password changed successfully' });
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
    async getUserActivityLog(req, res) {
        try {
            const { id } = req.params;
            const limit = parseInt(req.query.limit) || 50;
            const logs = await user_service_1.userService.getUserActivityLog(id, limit);
            res.json(logs);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    async bulkDeleteUsers(req, res) {
        try {
            const { userIds } = req.body;
            if (!Array.isArray(userIds) || userIds.length === 0) {
                return res.status(400).json({ message: 'User IDs array required' });
            }
            await user_service_1.userService.bulkDeleteUsers(userIds);
            // Log activity
            if (req.user) {
                (0, mockDb_1.addActivityLog)({
                    userId: req.user.id,
                    action: 'bulk_delete',
                    resource: 'users',
                    timestamp: new Date(),
                    details: { deletedCount: userIds.length },
                });
            }
            res.json({ message: `${userIds.length} users deleted successfully` });
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
    async bulkUpdateUserRole(req, res) {
        try {
            const { userIds, roleId } = req.body;
            if (!Array.isArray(userIds) || userIds.length === 0 || !roleId) {
                return res.status(400).json({ message: 'User IDs array and role ID required' });
            }
            await user_service_1.userService.bulkUpdateUserRole(userIds, roleId);
            // Log activity
            if (req.user) {
                (0, mockDb_1.addActivityLog)({
                    userId: req.user.id,
                    action: 'bulk_update_role',
                    resource: 'users',
                    timestamp: new Date(),
                    details: { updatedCount: userIds.length, roleId },
                });
            }
            res.json({ message: `${userIds.length} users role updated successfully` });
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
}
exports.UsersController = UsersController;
exports.usersController = new UsersController();
//# sourceMappingURL=users.controller.js.map