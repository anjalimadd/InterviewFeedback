# Claude Code Project Guide

## Project Overview
Realtime Interview Feedback Board - A MERN stack application providing real-time feedback during technical interviews.

## Tech Stack
- **Frontend**: React 19 + TypeScript, Vite, Redux Toolkit, Tailwind CSS
- **Backend**: Node.js, Express.js, MongoDB, Redis
- **Architecture**: Monorepo with separate client and server folders

## Monorepo Setup
This is a npm workspaces monorepo with two main workspaces:
- `client/` - React frontend
- `server/` - Express backend

Commands run at root affect both workspaces:
- `npm run dev` - Runs both client and server
- `npm run build` - Builds both
- `npm run lint` - Lints both

## Key Files and Directories

### Backend Structure
```
server/
├── src/
│   ├── config/           # Database, Redis, constants
│   ├── controllers/      # Business logic (authController.js)
│   ├── middleware/       # Auth, error handling
│   ├── models/          # MongoDB schemas (User.js)
│   ├── routes/          # API endpoints (authRoutes.js)
│   ├── services/        # Services for sockets, redis
│   ├── utils/           # asyncHandler, responseFormatter, logger
│   ├── app.js           # Express app with middleware
│   └── server.js        # Server entry point
├── .env.example         # Environment variables template
└── package.json
```

### Frontend Structure
```
client/
├── src/
│   ├── app/             # Redux store, hooks
│   ├── components/      # Header, Footer, etc.
│   ├── features/        # Redux slices (auth/authSlice.ts)
│   ├── hooks/           # useAuth custom hook
│   ├── layouts/         # RootLayout, AuthLayout
│   ├── pages/           # Home, Login, Register, Dashboard
│   ├── routes/          # Router, ProtectedRoute
│   ├── services/        # axiosInstance.ts, api.ts (RTK Query)
│   ├── types/           # TypeScript interfaces
│   ├── constants/       # Routes, API endpoints
│   ├── utils/           # Helper functions
│   └── main.tsx         # Entry point with Redux & Router
├── tailwind.config.js
├── vite.config.ts       # Absolute imports (@/) configured
└── package.json
```

## Important Configurations

### Absolute Imports (@/)
Both client and server support absolute imports:
- Client: Configured in `vite.config.ts` and `tsconfig.app.json`
- Backend: Using ES modules, ready for absolute imports

### Environment Variables
- **Server**: `server/.env` (copy from `.env.example`)
- **Client**: `client/.env` (copy from `.env.example`)

Key variables:
- `MONGODB_URI` - MongoDB connection string
- `REDIS_URL` - Redis connection URL
- `JWT_SECRET` - JWT signing secret
- `VITE_API_URL` - Frontend API base URL

### Authentication Flow
1. User registers/logs in
2. Backend generates JWT token
3. Token stored in localStorage and cookie
4. Frontend sends token in Authorization header
5. Protected routes checked via ProtectedRoute wrapper
6. Token blacklisting on logout via Redis

## Development Guidelines

### Code Style
- Prettier formatting (.prettierrc at root)
- ESLint for linting
- TypeScript for type safety (frontend)
- ES modules throughout

### Backend Best Practices
- Use `asyncHandler` utility for async route handlers
- Use `ApiResponse` and `ApiError` for consistent responses
- All errors caught by global error handler
- Constants centralized in `config/constants.js`
- Models handle business logic, controllers handle routes

### Frontend Best Practices
- Use Redux hooks: `useAppDispatch`, `useAppSelector`
- Use custom `useAuth` hook for authentication
- Components use Tailwind classes (no CSS files)
- Lazy load pages for code splitting
- Use TypeScript for type safety

## API Versioning
All APIs use `/api/v1/` prefix. Example:
- `/api/v1/auth/login`
- `/api/v1/auth/register`
- `/api/v1/auth/me`

Health check available at `/health` (no version prefix).

## Security Features
- JWT authentication with token expiry
- Token blacklist via Redis
- Rate limiting (100 requests per 15 minutes)
- Helmet.js for security headers
- CORS with origin validation
- Password hashing with bcryptjs
- HTTP-only secure cookies

## Testing & Debugging

### Backend
- Start server: `npm run dev:server`
- Logs available in console with JSON format
- Morgan middleware logs HTTP requests

### Frontend
- Start client: `npm run dev:client`
- Redux DevTools available
- TypeScript compilation errors shown in terminal

## Common Tasks

### Add New API Endpoint
1. Create controller in `server/src/controllers/`
2. Create route in `server/src/routes/`
3. Register route in `server/src/app.js`
4. Add RTK Query endpoint in `client/src/services/api.ts`

### Add New Page
1. Create component in `client/src/pages/`
2. Add route in `client/src/routes/Router.tsx`
3. Add route constant in `client/src/constants/routes.ts`

### Add New Redux State
1. Create slice in `client/src/features/`
2. Register in `client/src/app/store.ts`
3. Use custom hooks for access

## Deployment Notes
- Build client: `npm run build:client` → outputs to `client/dist`
- Build server: `npm run build:server` (no special build for Node)
- Ensure all environment variables set in production
- Redis and MongoDB must be accessible
- Frontend should be served separately (CDN/static server)

## Useful Commands
```bash
# Development
npm run dev              # Both
npm run dev:server      # Server only
npm run dev:client      # Client only

# Production
npm run build           # Build both
npm run start           # Start server

# Code quality
npm run lint            # Lint both
npm run lint:fix        # Fix linting issues

# Workspaces
npm --workspace=server install pkg    # Install in server
npm --workspace=client install pkg    # Install in client
```

## Notes for Future Work
- Socket.io setup ready in `server/src/sockets/`
- Redis setup ready for caching and token blacklist
- Feedback, Session, and Interview models to be created
- WebSocket integration for real-time feedback
- Analytics and metrics dashboard features
