"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const roles_controller_1 = require("../controllers/roles.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
// All role routes require authentication
router.use(auth_middleware_1.authMiddleware);
router.get('/', (req, res) => roles_controller_1.rolesController.getAllRoles(req, res));
router.get('/permissions', (req, res) => roles_controller_1.rolesController.getAllPermissions(req, res));
router.get('/:id', (req, res) => roles_controller_1.rolesController.getRoleById(req, res));
router.get('/:id/permissions', (req, res) => roles_controller_1.rolesController.getPermissionsByRoleId(req, res));
router.post('/', auth_middleware_1.adminMiddleware, (req, res) => roles_controller_1.rolesController.createRole(req, res));
router.put('/:id', auth_middleware_1.adminMiddleware, (req, res) => roles_controller_1.rolesController.updateRole(req, res));
router.delete('/:id', auth_middleware_1.adminMiddleware, (req, res) => roles_controller_1.rolesController.deleteRole(req, res));
exports.default = router;
//# sourceMappingURL=roles.routes.js.map