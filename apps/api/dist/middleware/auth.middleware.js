"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = authMiddleware;
exports.adminMiddleware = adminMiddleware;
exports.errorHandler = errorHandler;
const jwt_1 = require("../utils/jwt");
const mockDb_1 = require("../utils/mockDb");
function authMiddleware(req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Missing or invalid authorization header' });
        }
        const token = authHeader.substring(7);
        // Check if token is invalidated
        if (mockDb_1.mockDb.invalidatedTokens.has(token)) {
            return res.status(401).json({ message: 'Token has been invalidated' });
        }
        const payload = (0, jwt_1.verifyToken)(token);
        if (!payload) {
            return res.status(401).json({ message: 'Invalid or expired token' });
        }
        req.user = payload;
        next();
    }
    catch (error) {
        res.status(401).json({ message: 'Unauthorized' });
    }
}
function adminMiddleware(req, res, next) {
    try {
        if (!req.user) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        const user = mockDb_1.mockDb.users.find((u) => u.id === req.user.id);
        if (!user) {
            return res.status(401).json({ message: 'User not found' });
        }
        const role = mockDb_1.mockDb.roles.find((r) => r.id === user.roleId);
        if (!role || role.name !== 'Admin') {
            return res.status(403).json({ message: 'Forbidden: Admin access required' });
        }
        next();
    }
    catch (error) {
        res.status(403).json({ message: 'Forbidden' });
    }
}
function errorHandler(err, req, res, next) {
    console.error(err);
    if (err.name === 'ValidationError') {
        return res.status(400).json({ message: 'Validation error', errors: err.errors });
    }
    if (err.name === 'UnauthorizedError') {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    res.status(err.status || 500).json({
        message: err.message || 'Internal server error',
    });
}
//# sourceMappingURL=auth.middleware.js.map