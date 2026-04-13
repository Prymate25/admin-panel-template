import { api } from './api';
import { Role, Permission } from '../types/index';

export class RoleService {
  async getAllRoles(): Promise<Role[]> {
    const response = await api.get<Role[]>('/roles');
    return response.data;
  }

  async getRoleById(id: string): Promise<Role> {
    const response = await api.get<Role>(`/roles/${id}`);
    return response.data;
  }

  async createRole(data: {
    name: string;
    description: string;
    permissions: string[];
  }): Promise<Role> {
    const response = await api.post<Role>('/roles', data);
    return response.data;
  }

  async updateRole(
    id: string,
    data: Partial<{
      name: string;
      description: string;
      permissions: string[];
    }>
  ): Promise<Role> {
    const response = await api.put<Role>(`/roles/${id}`, data);
    return response.data;
  }

  async deleteRole(id: string): Promise<void> {
    await api.delete(`/roles/${id}`);
  }

  async getAllPermissions(): Promise<Permission[]> {
    const response = await api.get<Permission[]>('/roles/permissions');
    return response.data;
  }

  async getPermissionsByRoleId(roleId: string): Promise<Permission[]> {
    const response = await api.get<Permission[]>(`/roles/${roleId}/permissions`);
    return response.data;
  }
}

export const roleService = new RoleService();
