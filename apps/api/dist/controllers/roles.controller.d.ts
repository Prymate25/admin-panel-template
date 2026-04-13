import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
export declare class RolesController {
    getAllRoles(req: AuthRequest, res: Response): Promise<void>;
    getRoleById(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
    createRole(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
    updateRole(req: AuthRequest, res: Response): Promise<void>;
    deleteRole(req: AuthRequest, res: Response): Promise<void>;
    getAllPermissions(req: AuthRequest, res: Response): Promise<void>;
    getPermissionsByRoleId(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
}
export declare const rolesController: RolesController;
//# sourceMappingURL=roles.controller.d.ts.map