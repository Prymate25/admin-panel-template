import { api } from './api';
import { User, PaginatedResponse } from '../types/index';

export class UserService {
  async getAllUsers(
    page: number = 1,
    pageSize: number = 10,
    search?: string,
    roleId?: string,
    status?: string
  ): Promise<PaginatedResponse<User>> {
    const params = new URLSearchParams();
    params.append('page', page.toString());
    params.append('pageSize', pageSize.toString());
    if (search) params.append('search', search);
    if (roleId) params.append('roleId', roleId);
    if (status) params.append('status', status);

    const response = await api.get<PaginatedResponse<User>>(`/users?${params.toString()}`);
    return response.data;
  }

  async getUserById(id: string): Promise<User> {
    const response = await api.get<User>(`/users/${id}`);
    return response.data;
  }

  async createUser(data: {
    email: string;
    firstName: string;
    lastName: string;
    password: string;
    roleId: string;
  }): Promise<User> {
    const response = await api.post<User>('/users', data);
    return response.data;
  }

  async updateUser(
    id: string,
    data: Partial<{
      firstName: string;
      lastName: string;
      status: 'active' | 'inactive' | 'suspended';
      roleId: string;
    }>
  ): Promise<User> {
    const response = await api.put<User>(`/users/${id}`, data);
    return response.data;
  }

  async deleteUser(id: string): Promise<void> {
    await api.delete(`/users/${id}`);
  }

  async changePassword(userId: string, newPassword: string): Promise<void> {
    await api.patch(`/users/${userId}/password`, { newPassword });
  }

  async getUserActivityLog(userId: string, limit: number = 50): Promise<any[]> {
    const response = await api.get(`/users/${userId}/activity?limit=${limit}`);
    return response.data;
  }

  async bulkDeleteUsers(userIds: string[]): Promise<void> {
    await api.post('/users/bulk/delete', { userIds });
  }

  async bulkUpdateUserRole(userIds: string[], roleId: string): Promise<void> {
    await api.post('/users/bulk/update-role', { userIds, roleId });
  }
}

export const userService = new UserService();
