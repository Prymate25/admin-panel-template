import { Router } from 'express';
import { rolesController } from '../controllers/roles.controller';
import { authMiddleware, adminMiddleware } from '../middleware/auth.middleware';

const router = Router();

// All role routes require authentication
router.use(authMiddleware);

router.get('/', (req, res) => rolesController.getAllRoles(req, res));
router.get('/permissions', (req, res) => rolesController.getAllPermissions(req, res));
router.get('/:id', (req, res) => rolesController.getRoleById(req, res));
router.get('/:id/permissions', (req, res) => rolesController.getPermissionsByRoleId(req, res));
router.post('/', adminMiddleware, (req, res) => rolesController.createRole(req, res));
router.put('/:id', adminMiddleware, (req, res) => rolesController.updateRole(req, res));
router.delete('/:id', adminMiddleware, (req, res) => rolesController.deleteRole(req, res));

export default router;
