import { Role, Permission } from '../types/index';
export declare class RoleService {
    getAllRoles(): Role[];
    getRoleById(id: string): Role | null;
    createRole(data: {
        name: string;
        description: string;
        permissions: string[];
    }): Role;
    updateRole(id: string, data: Partial<{
        name: string;
        description: string;
        permissions: string[];
    }>): Role;
    deleteRole(id: string): void;
    getAllPermissions(): Permission[];
    getPermissionsByRoleId(roleId: string): Permission[];
}
export declare const roleService: RoleService;
//# sourceMappingURL=role.service.d.ts.map