"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const users_controller_1 = require("../controllers/users.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
// All user routes require authentication
router.use(auth_middleware_1.authMiddleware);
router.get('/', (req, res) => users_controller_1.usersController.getAllUsers(req, res));
router.get('/:id', (req, res) => users_controller_1.usersController.getUserById(req, res));
router.post('/', auth_middleware_1.adminMiddleware, (req, res) => users_controller_1.usersController.createUser(req, res));
router.put('/:id', auth_middleware_1.adminMiddleware, (req, res) => users_controller_1.usersController.updateUser(req, res));
router.delete('/:id', auth_middleware_1.adminMiddleware, (req, res) => users_controller_1.usersController.deleteUser(req, res));
router.patch('/:id/password', (req, res) => users_controller_1.usersController.changeUserPassword(req, res));
router.get('/:id/activity', (req, res) => users_controller_1.usersController.getUserActivityLog(req, res));
router.post('/bulk/delete', auth_middleware_1.adminMiddleware, (req, res) => users_controller_1.usersController.bulkDeleteUsers(req, res));
router.post('/bulk/update-role', auth_middleware_1.adminMiddleware, (req, res) => users_controller_1.usersController.bulkUpdateUserRole(req, res));
exports.default = router;
//# sourceMappingURL=users.routes.js.map