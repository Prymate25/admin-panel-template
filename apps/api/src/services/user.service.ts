import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { mockDb, getUserById, getRoleById, getActivityLogsByUserId } from '../utils/mockDb';
import { User, PaginatedResponse, ActivityLog } from '../types/index';

export class UserService {
  async getAllUsers(
    page: number = 1,
    pageSize: number = 10,
    search?: string,
    roleId?: string,
    status?: string
  ): Promise<PaginatedResponse<User>> {
    let users = [...mockDb.users];

    // Filter by search term
    if (search) {
      const searchLower = search.toLowerCase();
      users = users.filter(
        (u) =>
          u.email.toLowerCase().includes(searchLower) ||
          u.firstName.toLowerCase().includes(searchLower) ||
          u.lastName.toLowerCase().includes(searchLower)
      );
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
    const usersWithoutPassword = paginatedUsers.map(({ password, ...user }) => user as User);

    return {
      data: usersWithoutPassword,
      total,
      page,
      pageSize,
      totalPages,
    };
  }

  async getUserById(id: string): Promise<User | null> {
    const user = getUserById(id);
    if (!user) {
      return null;
    }

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword as User;
  }

  async createUser(data: {
    email: string;
    firstName: string;
    lastName: string;
    password: string;
    roleId: string;
  }): Promise<User> {
    // Check if email already exists
    if (mockDb.users.find((u) => u.email === data.email)) {
      throw new Error('Email already exists');
    }

    // Check if role exists
    if (!getRoleById(data.roleId)) {
      throw new Error('Role not found');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const newUser: User = {
      id: uuidv4(),
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      password: hashedPassword,
      roleId: data.roleId,
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    mockDb.users.push(newUser);

    const { password, ...userWithoutPassword } = newUser;
    return userWithoutPassword as User;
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
    const user = getUserById(id);
    if (!user) {
      throw new Error('User not found');
    }

    if (data.roleId && !getRoleById(data.roleId)) {
      throw new Error('Role not found');
    }

    Object.assign(user, data, { updatedAt: new Date() });

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword as User;
  }

  async deleteUser(id: string): Promise<void> {
    const index = mockDb.users.findIndex((u) => u.id === id);
    if (index === -1) {
      throw new Error('User not found');
    }

    mockDb.users.splice(index, 1);
  }

  async changeUserPassword(userId: string, newPassword: string): Promise<void> {
    const user = getUserById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.updatedAt = new Date();
  }

  async getUserActivityLog(userId: string, limit: number = 50): Promise<ActivityLog[]> {
    return getActivityLogsByUserId(userId, limit);
  }

  async bulkDeleteUsers(userIds: string[]): Promise<void> {
    for (const id of userIds) {
      const index = mockDb.users.findIndex((u) => u.id === id);
      if (index !== -1) {
        mockDb.users.splice(index, 1);
      }
    }
  }

  async bulkUpdateUserRole(userIds: string[], roleId: string): Promise<void> {
    if (!getRoleById(roleId)) {
      throw new Error('Role not found');
    }

    for (const id of userIds) {
      const user = getUserById(id);
      if (user) {
        user.roleId = roleId;
        user.updatedAt = new Date();
      }
    }
  }
}

export const userService = new UserService();
