import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { roleService } from '../services/role.service';
import { addActivityLog } from '../utils/mockDb';

export class RolesController {
  async getAllRoles(req: AuthRequest, res: Response) {
    try {
      const roles = roleService.getAllRoles();
      res.json(roles);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async getRoleById(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const role = roleService.getRoleById(id);

      if (!role) {
        return res.status(404).json({ message: 'Role not found' });
      }

      res.json(role);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async createRole(req: AuthRequest, res: Response) {
    try {
      const { name, description, permissions } = req.body;

      if (!name || !description || !Array.isArray(permissions)) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      const role = roleService.createRole({
        name,
        description,
        permissions,
      });

      // Log activity
      if (req.user) {
        addActivityLog({
          userId: req.user.id,
          action: 'create',
          resource: 'roles',
          timestamp: new Date(),
          details: { createdRoleId: role.id },
        });
      }

      res.status(201).json(role);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async updateRole(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const { name, description, permissions } = req.body;

      const role = roleService.updateRole(id, {
        name,
        description,
        permissions,
      });

      // Log activity
      if (req.user) {
        addActivityLog({
          userId: req.user.id,
          action: 'update',
          resource: 'roles',
          timestamp: new Date(),
          details: { updatedRoleId: id },
        });
      }

      res.json(role);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async deleteRole(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;

      roleService.deleteRole(id);

      // Log activity
      if (req.user) {
        addActivityLog({
          userId: req.user.id,
          action: 'delete',
          resource: 'roles',
          timestamp: new Date(),
          details: { deletedRoleId: id },
        });
      }

      res.json({ message: 'Role deleted successfully' });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async getAllPermissions(req: AuthRequest, res: Response) {
    try {
      const permissions = roleService.getAllPermissions();
      res.json(permissions);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async getPermissionsByRoleId(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const permissions = roleService.getPermissionsByRoleId(id);

      if (permissions.length === 0) {
        return res.status(404).json({ message: 'Role not found or has no permissions' });
      }

      res.json(permissions);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }
}

export const rolesController = new RolesController();
