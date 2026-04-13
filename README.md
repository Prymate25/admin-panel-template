# Admin Panel Template

A fully functional, production-ready admin panel template built with a modern technology stack.

## Technology Stack

- **Frontend**: Vue.js 3 + TypeScript + Composition API + Pinia + Vue Router + Tailwind CSS
- **Backend**: Node.js + Express + TypeScript + JWT Authentication
- **Architecture**: Decoupled monorepo (frontend and backend as separate applications)

## Features

- **Authentication System**: Login, registration, JWT token generation, token refresh, and protected routes.
- **User Management**: Paginated user list, search, filter, sorting, detailed user profiles, creation, editing, and bulk actions.
- **Role & Permission Management**: Role listing, creation, editing, deletion, and permission assignment.
- **Analytics Dashboards**: Key metrics, user growth, registration sources, user analytics, and system performance metrics.
- **Activity Logging**: Track user actions and system events.

## Project Structure

```
admin-panel-template/
├── apps/
│   ├── api/          # Express backend (port 3001)
│   └── frontend/     # Vue.js frontend (port 5173)
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm (v9 or higher recommended)

### 1. Setup Backend (API)

```bash
cd apps/api
npm install
npm run dev
```

The API will run on `http://localhost:3001`.

### 2. Setup Frontend

Open a new terminal window:

```bash
cd apps/frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173`.

## Demo Credentials

You can use the following credentials to log in to the admin panel:

- **Email**: `admin@example.com`
- **Password**: `admin123`

## Development Notes

- The backend currently uses an in-memory mock database (`mockDb.ts`) for demonstration purposes. In a real-world scenario, you would replace this with a real database like PostgreSQL, MySQL, or MongoDB.
- The frontend is built using Tailwind CSS for styling and includes custom components for layout, navigation, and data presentation.
- Authentication is handled using JWT tokens, with a short-lived access token and a long-lived refresh token.
- The project is structured as a monorepo, making it easy to manage both frontend and backend codebases in a single repository.

## License

This project is open-source and available under the MIT License.
