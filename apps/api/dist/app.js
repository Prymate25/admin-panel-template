"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const mockDb_1 = require("./utils/mockDb");
const auth_middleware_1 = require("./middleware/auth.middleware");
// Routes
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const users_routes_1 = __importDefault(require("./routes/users.routes"));
const roles_routes_1 = __importDefault(require("./routes/roles.routes"));
const analytics_routes_1 = __importDefault(require("./routes/analytics.routes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3001;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';
// Middleware
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, cors_1.default)({
    origin: CORS_ORIGIN,
    credentials: true,
}));
// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'API is running' });
});
// API Routes
app.use('/api/auth', auth_routes_1.default);
app.use('/api/users', users_routes_1.default);
app.use('/api/roles', roles_routes_1.default);
app.use('/api/analytics', analytics_routes_1.default);
// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});
// Error handler
app.use(auth_middleware_1.errorHandler);
// Initialize mock database and start server
async function startServer() {
    try {
        await (0, mockDb_1.initializeMockDb)();
        console.log('Mock database initialized');
        app.listen(PORT, () => {
            console.log(`API server is running on port ${PORT}`);
            console.log(`CORS origin: ${CORS_ORIGIN}`);
            console.log(`Health check: http://localhost:${PORT}/health`);
        });
    }
    catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}
startServer();
exports.default = app;
//# sourceMappingURL=app.js.map