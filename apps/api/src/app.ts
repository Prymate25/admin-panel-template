import express, { Express } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initializeMockDb } from './utils/mockDb';
import { errorHandler } from './middleware/auth.middleware';

// Routes
import authRoutes from './routes/auth.routes';
import usersRoutes from './routes/users.routes';
import rolesRoutes from './routes/roles.routes';
import analyticsRoutes from './routes/analytics.routes';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3001;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: CORS_ORIGIN,
    credentials: true,
  })
);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'API is running' });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/roles', rolesRoutes);
app.use('/api/analytics', analyticsRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error handler
app.use(errorHandler);

// Initialize mock database and start server
async function startServer() {
  try {
    await initializeMockDb();
    console.log('Mock database initialized');

    app.listen(PORT, () => {
      console.log(`API server is running on port ${PORT}`);
      console.log(`CORS origin: ${CORS_ORIGIN}`);
      console.log(`Health check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

export default app;
