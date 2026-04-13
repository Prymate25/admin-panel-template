import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
export declare class AuthController {
    register(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
    login(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
    refreshToken(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
    logout(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
}
export declare const authController: AuthController;
//# sourceMappingURL=auth.controller.d.ts.map