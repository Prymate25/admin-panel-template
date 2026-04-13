import { Router } from 'express';
import { usersController } from '../controllers/users.controller';
import { authMiddleware, adminMiddleware } from '../middleware/auth.middleware';

const router = Router();

// All user routes require authentication
router.use(authMiddleware);

router.get('/', (req, res) => usersController.getAllUsers(req, res));
router.get('/:id', (req, res) => usersController.getUserById(req, res));
router.post('/', adminMiddleware, (req, res) => usersController.createUser(req, res));
router.put('/:id', adminMiddleware, (req, res) => usersController.updateUser(req, res));
router.delete('/:id', adminMiddleware, (req, res) => usersController.deleteUser(req, res));
router.patch('/:id/password', (req, res) => usersController.changeUserPassword(req, res));
router.get('/:id/activity', (req, res) => usersController.getUserActivityLog(req, res));
router.post('/bulk/delete', adminMiddleware, (req, res) => usersController.bulkDeleteUsers(req, res));
router.post('/bulk/update-role', adminMiddleware, (req, res) => usersController.bulkUpdateUserRole(req, res));

export default router;
