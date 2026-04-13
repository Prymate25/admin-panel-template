import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import { mockDb } from '../utils/mockDb';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    roleId: string;
  };
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Missing or invalid authorization header' });
    }

    const token = authHeader.substring(7);

    // Check if token is invalidated
    if (mockDb.invalidatedTokens.has(token)) {
      return res.status(401).json({ message: 'Token has been invalidated' });
    }

    const payload = verifyToken(token);

    if (!payload) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }

    req.user = payload;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Unauthorized' });
  }
}

export function adminMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const user = mockDb.users.find((u) => u.id === req.user!.id);
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    const role = mockDb.roles.find((r) => r.id === user.roleId);
    if (!role || role.name !== 'Admin') {
      return res.status(403).json({ message: 'Forbidden: Admin access required' });
    }

    next();
  } catch (error) {
    res.status(403).json({ message: 'Forbidden' });
  }
}

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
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
