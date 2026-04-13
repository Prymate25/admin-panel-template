import { v4 as uuidv4 } from 'uuid';
import { mockDb, getRoleById, getPermissionById } from '../utils/mockDb';
import { Role, Permission } from '../types/index';

export class RoleService {
  getAllRoles(): Role[] {
    return mockDb.roles;
  }

  getRoleById(id: string): Role | null {
    return getRoleById(id) || null;
  }

  createRole(data: {
    name: string;
    description: string;
    permissions: string[];
  }): Role {
    // Check if role name already exists
    if (mockDb.roles.find((r) => r.name === data.name)) {
      throw new Error('Role name already exists');
    }

    // Validate permissions
    for (const permId of data.permissions) {
      if (!getPermissionById(permId)) {
        throw new Error(`Permission ${permId} not found`);
      }
    }

    const newRole: Role = {
      id: uuidv4(),
      name: data.name,
      description: data.description,
      permissions: data.permissions,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    mockDb.roles.push(newRole);
    return newRole;
  }

  updateRole(
    id: string,
    data: Partial<{
      name: string;
      description: string;
      permissions: string[];
    }>
  ): Role {
    const role = getRoleById(id);
    if (!role) {
      throw new Error('Role not found');
    }

    // Check if new name already exists
    if (data.name && data.name !== role.name) {
      if (mockDb.roles.find((r) => r.name === data.name)) {
        throw new Error('Role name already exists');
      }
    }

    // Validate permissions
    if (data.permissions) {
      for (const permId of data.permissions) {
        if (!getPermissionById(permId)) {
          throw new Error(`Permission ${permId} not found`);
        }
      }
    }

    Object.assign(role, data, { updatedAt: new Date() });
    return role;
  }

  deleteRole(id: string): void {
    const index = mockDb.roles.findIndex((r) => r.id === id);
    if (index === -1) {
      throw new Error('Role not found');
    }

    // Prevent deletion of default roles
    const role = mockDb.roles[index];
    if (['Admin', 'Manager', 'User'].includes(role.name)) {
      throw new Error('Cannot delete default roles');
    }

    mockDb.roles.splice(index, 1);
  }

  getAllPermissions(): Permission[] {
    return mockDb.permissions;
  }

  getPermissionsByRoleId(roleId: string): Permission[] {
    const role = getRoleById(roleId);
    if (!role) {
      return [];
    }

    return mockDb.permissions.filter((p) => role.permissions.includes(p.id));
  }
}

export const roleService = new RoleService();
