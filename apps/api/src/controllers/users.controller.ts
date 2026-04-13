import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { userService } from '../services/user.service';
import { addActivityLog } from '../utils/mockDb';

export class UsersController {
  async getAllUsers(req: AuthRequest, res: Response) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const pageSize = parseInt(req.query.pageSize as string) || 10;
      const search = req.query.search as string;
      const roleId = req.query.roleId as string;
      const status = req.query.status as string;

      const result = await userService.getAllUsers(page, pageSize, search, roleId, status);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async getUserById(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const user = await userService.getUserById(id);

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json(user);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async createUser(req: AuthRequest, res: Response) {
    try {
      const { email, firstName, lastName, password, roleId } = req.body;

      if (!email || !firstName || !lastName || !password || !roleId) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      const user = await userService.createUser({
        email,
        firstName,
        lastName,
        password,
        roleId,
      });

      // Log activity
      if (req.user) {
        addActivityLog({
          userId: req.user.id,
          action: 'create',
          resource: 'users',
          timestamp: new Date(),
          details: { createdUserId: user.id },
        });
      }

      res.status(201).json(user);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async updateUser(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const { firstName, lastName, status, roleId } = req.body;

      const user = await userService.updateUser(id, {
        firstName,
        lastName,
        status,
        roleId,
      });

      // Log activity
      if (req.user) {
        addActivityLog({
          userId: req.user.id,
          action: 'update',
          resource: 'users',
          timestamp: new Date(),
          details: { updatedUserId: id },
        });
      }

      res.json(user);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async deleteUser(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;

      await userService.deleteUser(id);

      // Log activity
      if (req.user) {
        addActivityLog({
          userId: req.user.id,
          action: 'delete',
          resource: 'users',
          timestamp: new Date(),
          details: { deletedUserId: id },
        });
      }

      res.json({ message: 'User deleted successfully' });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async changeUserPassword(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const { newPassword } = req.body;

      if (!newPassword) {
        return res.status(400).json({ message: 'New password required' });
      }

      await userService.changeUserPassword(id, newPassword);

      res.json({ message: 'Password changed successfully' });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async getUserActivityLog(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const limit = parseInt(req.query.limit as string) || 50;

      const logs = await userService.getUserActivityLog(id, limit);
      res.json(logs);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async bulkDeleteUsers(req: AuthRequest, res: Response) {
    try {
      const { userIds } = req.body;

      if (!Array.isArray(userIds) || userIds.length === 0) {
        return res.status(400).json({ message: 'User IDs array required' });
      }

      await userService.bulkDeleteUsers(userIds);

      // Log activity
      if (req.user) {
        addActivityLog({
          userId: req.user.id,
          action: 'bulk_delete',
          resource: 'users',
          timestamp: new Date(),
          details: { deletedCount: userIds.length },
        });
      }

      res.json({ message: `${userIds.length} users deleted successfully` });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async bulkUpdateUserRole(req: AuthRequest, res: Response) {
    try {
      const { userIds, roleId } = req.body;

      if (!Array.isArray(userIds) || userIds.length === 0 || !roleId) {
        return res.status(400).json({ message: 'User IDs array and role ID required' });
      }

      await userService.bulkUpdateUserRole(userIds, roleId);

      // Log activity
      if (req.user) {
        addActivityLog({
          userId: req.user.id,
          action: 'bulk_update_role',
          resource: 'users',
          timestamp: new Date(),
          details: { updatedCount: userIds.length, roleId },
        });
      }

      res.json({ message: `${userIds.length} users role updated successfully` });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}

export const usersController = new UsersController();
