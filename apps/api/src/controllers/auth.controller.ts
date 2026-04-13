import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { authService } from '../services/auth.service';
import { addActivityLog } from '../utils/mockDb';

export class AuthController {
  async register(req: AuthRequest, res: Response) {
    try {
      const { email, password, firstName, lastName } = req.body;

      if (!email || !password || !firstName || !lastName) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      const result = await authService.register({
        email,
        password,
        firstName,
        lastName,
      });

      res.status(201).json(result);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async login(req: AuthRequest, res: Response) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      const result = await authService.login({ email, password });

      // Log activity
      addActivityLog({
        userId: result.user.id,
        action: 'login',
        resource: 'auth',
        timestamp: new Date(),
      });

      res.json(result);
    } catch (error: any) {
      res.status(401).json({ message: error.message });
    }
  }

  async refreshToken(req: AuthRequest, res: Response) {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        return res.status(400).json({ message: 'Refresh token required' });
      }

      const result = await authService.refreshToken(refreshToken);
      res.json(result);
    } catch (error: any) {
      res.status(401).json({ message: error.message });
    }
  }

  async logout(req: AuthRequest, res: Response) {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(400).json({ message: 'Missing authorization header' });
      }

      const token = authHeader.substring(7);
      authService.logout(token);

      // Log activity
      if (req.user) {
        addActivityLog({
          userId: req.user.id,
          action: 'logout',
          resource: 'auth',
          timestamp: new Date(),
        });
      }

      res.json({ message: 'Logged out successfully' });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}

export const authController = new AuthController();
