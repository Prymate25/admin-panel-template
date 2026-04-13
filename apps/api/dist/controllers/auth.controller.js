"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = exports.AuthController = void 0;
const auth_service_1 = require("../services/auth.service");
const mockDb_1 = require("../utils/mockDb");
class AuthController {
    async register(req, res) {
        try {
            const { email, password, firstName, lastName } = req.body;
            if (!email || !password || !firstName || !lastName) {
                return res.status(400).json({ message: 'Missing required fields' });
            }
            const result = await auth_service_1.authService.register({
                email,
                password,
                firstName,
                lastName,
            });
            res.status(201).json(result);
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
    async login(req, res) {
        try {
            const { email, password } = req.body;
            if (!email || !password) {
                return res.status(400).json({ message: 'Missing required fields' });
            }
            const result = await auth_service_1.authService.login({ email, password });
            // Log activity
            (0, mockDb_1.addActivityLog)({
                userId: result.user.id,
                action: 'login',
                resource: 'auth',
                timestamp: new Date(),
            });
            res.json(result);
        }
        catch (error) {
            res.status(401).json({ message: error.message });
        }
    }
    async refreshToken(req, res) {
        try {
            const { refreshToken } = req.body;
            if (!refreshToken) {
                return res.status(400).json({ message: 'Refresh token required' });
            }
            const result = await auth_service_1.authService.refreshToken(refreshToken);
            res.json(result);
        }
        catch (error) {
            res.status(401).json({ message: error.message });
        }
    }
    async logout(req, res) {
        try {
            const authHeader = req.headers.authorization;
            if (!authHeader || !authHeader.startsWith('Bearer ')) {
                return res.status(400).json({ message: 'Missing authorization header' });
            }
            const token = authHeader.substring(7);
            auth_service_1.authService.logout(token);
            // Log activity
            if (req.user) {
                (0, mockDb_1.addActivityLog)({
                    userId: req.user.id,
                    action: 'logout',
                    resource: 'auth',
                    timestamp: new Date(),
                });
            }
            res.json({ message: 'Logged out successfully' });
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
}
exports.AuthController = AuthController;
exports.authController = new AuthController();
//# sourceMappingURL=auth.controller.js.map