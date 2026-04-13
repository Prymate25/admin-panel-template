"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = exports.AuthService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const uuid_1 = require("uuid");
const jwt_1 = require("../utils/jwt");
const mockDb_1 = require("../utils/mockDb");
class AuthService {
    async login(request) {
        const user = (0, mockDb_1.getUserByEmail)(request.email);
        if (!user) {
            throw new Error('Invalid email or password');
        }
        if (user.status === 'suspended') {
            throw new Error('Account is suspended');
        }
        const isPasswordValid = await bcryptjs_1.default.compare(request.password, user.password || '');
        if (!isPasswordValid) {
            throw new Error('Invalid email or password');
        }
        // Update last login
        user.lastLogin = new Date();
        const token = (0, jwt_1.generateToken)({
            id: user.id,
            email: user.email,
            roleId: user.roleId,
        });
        const refreshToken = (0, jwt_1.generateRefreshToken)({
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
    async register(request) {
        // Check if user already exists
        if ((0, mockDb_1.getUserByEmail)(request.email)) {
            throw new Error('Email already registered');
        }
        // Hash password
        const hashedPassword = await bcryptjs_1.default.hash(request.password, 10);
        // Get default user role
        const userRole = mockDb_1.mockDb.roles.find((r) => r.name === 'User');
        if (!userRole) {
            throw new Error('Default user role not found');
        }
        // Create new user
        const newUser = {
            id: (0, uuid_1.v4)(),
            email: request.email,
            firstName: request.firstName,
            lastName: request.lastName,
            password: hashedPassword,
            roleId: userRole.id,
            status: 'active',
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        mockDb_1.mockDb.users.push(newUser);
        const token = (0, jwt_1.generateToken)({
            id: newUser.id,
            email: newUser.email,
            roleId: newUser.roleId,
        });
        const refreshToken = (0, jwt_1.generateRefreshToken)({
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
    async refreshToken(token) {
        const payload = (0, jwt_1.verifyToken)(token);
        if (!payload) {
            throw new Error('Invalid or expired refresh token');
        }
        const user = (0, mockDb_1.getUserById)(payload.id);
        if (!user) {
            throw new Error('User not found');
        }
        const newToken = (0, jwt_1.generateToken)({
            id: user.id,
            email: user.email,
            roleId: user.roleId,
        });
        const newRefreshToken = (0, jwt_1.generateRefreshToken)({
            id: user.id,
            email: user.email,
            roleId: user.roleId,
        });
        return {
            token: newToken,
            refreshToken: newRefreshToken,
        };
    }
    logout(token) {
        mockDb_1.mockDb.invalidatedTokens.add(token);
    }
}
exports.AuthService = AuthService;
exports.authService = new AuthService();
//# sourceMappingURL=auth.service.js.map