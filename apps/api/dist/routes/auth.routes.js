"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
router.post('/register', (req, res) => auth_controller_1.authController.register(req, res));
router.post('/login', (req, res) => auth_controller_1.authController.login(req, res));
router.post('/refresh', (req, res) => auth_controller_1.authController.refreshToken(req, res));
router.post('/logout', auth_middleware_1.authMiddleware, (req, res) => auth_controller_1.authController.logout(req, res));
exports.default = router;
//# sourceMappingURL=auth.routes.js.map