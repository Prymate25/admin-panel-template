import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcryptjs';
import { User, Role, Permission, ActivityLog } from '../types/index';

// Mock database store
export const mockDb = {
  users: [] as User[],
  roles: [] as Role[],
  permissions: [] as Permission[],
  activityLogs: [] as ActivityLog[],
  invalidatedTokens: new Set<string>(),
};

// Initialize with default data
export async function initializeMockDb() {
  // Create default permissions
  const permissions: Permission[] = [
    {
      id: uuidv4(),
      name: 'user.read',
      description: 'Read user information',
      resource: 'users',
      action: 'read',
    },
    {
      id: uuidv4(),
      name: 'user.create',
      description: 'Create new users',
      resource: 'users',
      action: 'create',
    },
    {
      id: uuidv4(),
      name: 'user.update',
      description: 'Update user information',
      resource: 'users',
      action: 'update',
    },
    {
      id: uuidv4(),
      name: 'user.delete',
      description: 'Delete users',
      resource: 'users',
      action: 'delete',
    },
    {
      id: uuidv4(),
      name: 'role.read',
      description: 'Read role information',
      resource: 'roles',
      action: 'read',
    },
    {
      id: uuidv4(),
      name: 'role.create',
      description: 'Create new roles',
      resource: 'roles',
      action: 'create',
    },
    {
      id: uuidv4(),
      name: 'role.update',
      description: 'Update role information',
      resource: 'roles',
      action: 'update',
    },
    {
      id: uuidv4(),
      name: 'role.delete',
      description: 'Delete roles',
      resource: 'roles',
      action: 'delete',
    },
    {
      id: uuidv4(),
      name: 'analytics.read',
      description: 'View analytics',
      resource: 'analytics',
      action: 'read',
    },
  ];

  mockDb.permissions = permissions;

  // Create default roles
  const adminRole: Role = {
    id: uuidv4(),
    name: 'Admin',
    description: 'Administrator with full access',
    permissions: permissions.map((p) => p.id),
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const managerRole: Role = {
    id: uuidv4(),
    name: 'Manager',
    description: 'Manager with user management access',
    permissions: permissions
      .filter((p) => p.resource === 'users' || p.resource === 'analytics')
      .map((p) => p.id),
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const userRole: Role = {
    id: uuidv4(),
    name: 'User',
    description: 'Regular user with limited access',
    permissions: permissions
      .filter((p) => p.name === 'user.read' || p.name === 'analytics.read')
      .map((p) => p.id),
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  mockDb.roles = [adminRole, managerRole, userRole];

  // Create default admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const adminUser: User = {
    id: uuidv4(),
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
  const sampleUsers: User[] = [];
  for (let i = 1; i <= 10; i++) {
    const hashedPwd = await bcrypt.hash('password123', 10);
    sampleUsers.push({
      id: uuidv4(),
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

  mockDb.users = [adminUser, ...sampleUsers];
}

export function getUserById(id: string): User | undefined {
  return mockDb.users.find((u) => u.id === id);
}

export function getUserByEmail(email: string): User | undefined {
  return mockDb.users.find((u) => u.email === email);
}

export function getRoleById(id: string): Role | undefined {
  return mockDb.roles.find((r) => r.id === id);
}

export function getPermissionById(id: string): Permission | undefined {
  return mockDb.permissions.find((p) => p.id === id);
}

export function addActivityLog(log: Omit<ActivityLog, 'id'>): ActivityLog {
  const newLog: ActivityLog = {
    ...log,
    id: uuidv4(),
  };
  mockDb.activityLogs.push(newLog);
  return newLog;
}

export function getActivityLogsByUserId(userId: string, limit: number = 50): ActivityLog[] {
  return mockDb.activityLogs.filter((log) => log.userId === userId).slice(-limit);
}
