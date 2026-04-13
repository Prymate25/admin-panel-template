# Admin Panel Template - Setup & Development Guide

## Quick Start

### Prerequisites
- Node.js v18+ and npm v9+
- Git (optional, for version control)

### 1. Backend Setup

```bash
cd apps/api
npm install
npm run dev
```

The API will start on `http://localhost:3001`

**Available Endpoints:**
- `GET /health` - Health check
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/refresh` - Refresh JWT token
- `POST /api/auth/logout` - Logout
- `GET /api/users` - List users (paginated)
- `GET /api/users/:id` - Get user details
- `POST /api/users` - Create user (admin only)
- `PUT /api/users/:id` - Update user (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)
- `GET /api/roles` - List all roles
- `GET /api/roles/:id` - Get role details
- `POST /api/roles` - Create role (admin only)
- `GET /api/analytics/dashboard` - Dashboard metrics
- `GET /api/analytics/users` - User analytics
- `GET /api/analytics/system` - System metrics

### 2. Frontend Setup

Open a new terminal window:

```bash
cd apps/frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`

## Demo Credentials

Use these credentials to log in:
- **Email**: admin@example.com
- **Password**: admin123

## Project Structure

```
admin-panel-template/
├── apps/
│   ├── api/
│   │   ├── src/
│   │   │   ├── controllers/      # Request handlers
│   │   │   ├── middleware/       # Auth & error handling
│   │   │   ├── routes/           # API routes
│   │   │   ├── services/         # Business logic
│   │   │   ├── types/            # TypeScript types
│   │   │   ├── utils/            # Utilities (JWT, mockDb)
│   │   │   └── app.ts            # Express app
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── .env.example
│   │
│   └── frontend/
│       ├── src/
│       │   ├── components/       # Vue components
│       │   ├── pages/            # Page components
│       │   ├── stores/           # Pinia stores
│       │   ├── services/         # API services
│       │   ├── router/           # Vue Router config
│       │   ├── types/            # TypeScript types
│       │   ├── assets/           # Styles & images
│       │   ├── App.vue           # Root component
│       │   └── main.ts           # Entry point
│       ├── index.html
│       ├── package.json
│       ├── tsconfig.json
│       ├── vite.config.ts
│       ├── tailwind.config.js
│       └── postcss.config.js
│
└── README.md
```

## Features Overview

### Authentication
- JWT-based authentication with access and refresh tokens
- Login and registration pages
- Protected routes with navigation guards
- Automatic token refresh on 401 errors

### User Management
- Paginated user list with search, filter, and sort
- User detail page with activity logs
- Create new users with role assignment
- Bulk delete and bulk role update operations
- User status management (active, inactive, suspended)

### Role Management
- View all roles and their permissions
- Create custom roles with permission selection
- Edit and delete roles (except default roles)
- Permission matrix visualization

### Analytics
- Dashboard with key metrics (total users, active users, new signups)
- User growth chart (30-day trend)
- Users by role distribution
- Registration sources breakdown
- User engagement metrics
- System performance metrics (uptime, API response time, error rate, DB query time)

### UI/UX
- Responsive sidebar navigation
- User profile dropdown in navbar
- Notification system
- Loading states and error handling
- Tailwind CSS styling with custom components
- Dark mode ready (theme store prepared)

## Development Notes

### Backend
- Uses in-memory mock database for demonstration
- Replace `mockDb.ts` with real database integration (PostgreSQL, MongoDB, etc.)
- All data is lost on server restart
- JWT secret should be changed in production

### Frontend
- Built with Vue 3 Composition API
- Pinia for state management
- Axios for HTTP requests with interceptors
- Vue Router for client-side routing
- Tailwind CSS v4 for styling
- Chart.js for data visualization

### Environment Variables

**Backend (.env)**
```
PORT=3001
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRY=24h
JWT_REFRESH_EXPIRY=7d
CORS_ORIGIN=http://localhost:5173
```

**Frontend (.env)**
```
VITE_API_BASE_URL=http://localhost:3001/api
VITE_APP_NAME=Admin Panel Template
```

## Building for Production

### Backend
```bash
cd apps/api
npm run build
npm start
```

### Frontend
```bash
cd apps/frontend
npm run build
npm run preview
```

## Customization Guide

### Adding New Pages
1. Create a new Vue component in `src/pages/`
2. Add a route in `src/router/index.ts`
3. Create corresponding API service methods if needed
4. Add navigation link in `Sidebar.vue`

### Adding New API Endpoints
1. Create controller method in `src/controllers/`
2. Create service method in `src/services/`
3. Add route in `src/routes/`
4. Create corresponding frontend service method
5. Update types in `src/types/index.ts`

### Styling
- Use Tailwind CSS utility classes
- Custom colors defined in `tailwind.config.js`
- Global styles in `src/assets/styles/main.css`
- Component-scoped styles in `.vue` files

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 3001
lsof -i :3001
# Kill process
kill -9 <PID>
```

### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors
- Ensure backend CORS_ORIGIN matches frontend URL
- Check backend is running on correct port
- Verify API_BASE_URL in frontend .env

## Next Steps for Production

1. **Database Integration**: Replace mock database with real database
2. **Authentication**: Implement proper OAuth2/OpenID Connect
3. **API Documentation**: Add Swagger/OpenAPI documentation
4. **Testing**: Add unit and integration tests
5. **Monitoring**: Implement logging and error tracking
6. **Security**: Add rate limiting, input validation, HTTPS
7. **Deployment**: Set up CI/CD pipeline and hosting
8. **Performance**: Optimize bundle size and API response times

## Support & Documentation

For more information, refer to:
- [Vue.js Documentation](https://vuejs.org)
- [Express.js Documentation](https://expressjs.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Chart.js Documentation](https://www.chartjs.org)
- [Pinia Documentation](https://pinia.vuejs.org)

---

**Last Updated**: 2024
**Version**: 1.0.0
