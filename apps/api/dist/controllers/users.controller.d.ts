import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
export declare class UsersController {
    getAllUsers(req: AuthRequest, res: Response): Promise<void>;
    getUserById(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
    createUser(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
    updateUser(req: AuthRequest, res: Response): Promise<void>;
    deleteUser(req: AuthRequest, res: Response): Promise<void>;
    changeUserPassword(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
    getUserActivityLog(req: AuthRequest, res: Response): Promise<void>;
    bulkDeleteUsers(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
    bulkUpdateUserRole(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
}
export declare const usersController: UsersController;
//# sourceMappingURL=users.controller.d.ts.map