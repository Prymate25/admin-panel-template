import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { generateToken, generateRefreshToken, verifyToken } from '../utils/jwt';
import { mockDb, getUserByEmail, getUserById } from '../utils/mockDb';
import { User, AuthResponse, LoginRequest, RegisterRequest } from '../types/index';

export class AuthService {
  async login(request: LoginRequest): Promise<AuthResponse> {
    const user = getUserByEmail(request.email);

    if (!user) {
      throw new Error('Invalid email or password');
    }

    if (user.status === 'suspended') {
      throw new Error('Account is suspended');
    }

    const isPasswordValid = await bcrypt.compare(request.password, user.password || '');

    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    // Update last login
    user.lastLogin = new Date();

    const token = generateToken({
      id: user.id,
      email: user.email,
      roleId: user.roleId,
    });

    const refreshToken = generateRefreshToken({
      id: user.id,
      email: user.email,
      roleId: user.roleId,
    });

    const { password, ...userWithoutPassword } = user;

    return {
      token,
      refreshToken,
      user: userWithoutPassword,
    };
  }

  async register(request: RegisterRequest): Promise<AuthResponse> {
    // Check if user already exists
    if (getUserByEmail(request.email)) {
      throw new Error('Email already registered');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(request.password, 10);

    // Get default user role
    const userRole = mockDb.roles.find((r) => r.name === 'User');
    if (!userRole) {
      throw new Error('Default user role not found');
    }

    // Create new user
    const newUser: User = {
      id: uuidv4(),
      email: request.email,
      firstName: request.firstName,
      lastName: request.lastName,
      password: hashedPassword,
      roleId: userRole.id,
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    mockDb.users.push(newUser);

    const token = generateToken({
      id: newUser.id,
      email: newUser.email,
      roleId: newUser.roleId,
    });

    const refreshToken = generateRefreshToken({
      id: newUser.id,
      email: newUser.email,
      roleId: newUser.roleId,
    });

    const { password, ...userWithoutPassword } = newUser;

    return {
      token,
      refreshToken,
      user: userWithoutPassword,
    };
  }

  async refreshToken(token: string): Promise<{ token: string; refreshToken: string }> {
    const payload = verifyToken(token);

    if (!payload) {
      throw new Error('Invalid or expired refresh token');
    }

    const user = getUserById(payload.id);
    if (!user) {
      throw new Error('User not found');
    }

    const newToken = generateToken({
      id: user.id,
      email: user.email,
      roleId: user.roleId,
    });

    const newRefreshToken = generateRefreshToken({
      id: user.id,
      email: user.email,
      roleId: user.roleId,
    });

    return {
      token: newToken,
      refreshToken: newRefreshToken,
    };
  }

  logout(token: string): void {
    mockDb.invalidatedTokens.add(token);
  }
}

export const authService = new AuthService();
