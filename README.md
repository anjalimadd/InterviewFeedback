# Realtime Interview Feedback Board

A production-ready MERN stack application for providing realtime feedback during technical interviews.

## Tech Stack

### Frontend
- **React 19** with TypeScript
- **Vite** - Lightning-fast build tool
- **Redux Toolkit** - State management
- **RTK Query** - Server state management
- **React Router v7** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Redis** - In-memory data store
- **JWT** - Authentication
- **Helmet** - Security headers
- **Morgan** - Request logging
- **Express Rate Limit** - API rate limiting

## Project Structure

```
realtime-interview-feedback-board/
├── client/                 # React frontend
│   ├── src/
│   │   ├── app/           # Redux store and hooks
│   │   ├── components/    # Reusable components
│   │   ├── features/      # Redux slices
│   │   ├── hooks/         # Custom React hooks
│   │   ├── layouts/       # Layout components
│   │   ├── pages/         # Page components
│   │   ├── routes/        # Routing setup
│   │   ├── services/      # API services
│   │   ├── types/         # TypeScript types
│   │   ├── constants/     # App constants
│   │   └── utils/         # Utility functions
│   └── package.json
├── server/                 # Express backend
│   ├── src/
│   │   ├── config/        # Configuration files
│   │   ├── controllers/   # Route controllers
│   │   ├── middleware/    # Express middleware
│   │   ├── models/        # MongoDB models
│   │   ├── routes/        # API routes
│   │   ├── services/      # Business logic
│   │   ├── utils/         # Utility functions
│   │   ├── app.js         # Express app
│   │   └── server.js      # Server entry point
│   └── package.json
├── package.json            # Root package.json (monorepo)
├── .prettierrc             # Code formatting
├── .gitignore             # Git ignore rules
└── README.md              # This file
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn
- MongoDB (local or Atlas)
- Redis (local or cloud)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd realtime-interview-feedback-board
```

2. **Install dependencies**
```bash
npm install
```

This installs dependencies for both client and server (monorepo setup).

3. **Setup environment variables**

**Server (.env)**
```bash
cp server/.env.example server/.env
```
Edit `server/.env` with your configuration:
- MongoDB URI
- Redis URL
- JWT Secret
- CORS origin

**Client (.env)**
```bash
cp client/.env.example client/.env
```

4. **Run development servers**
```bash
# Run both client and server
npm run dev

# Or run individually
npm run dev:server
npm run dev:client
```

### Available Scripts

#### Root Level
- `npm run dev` - Start both client and server in development mode
- `npm run dev:server` - Start only server in development mode
- `npm run dev:client` - Start only client in development mode
- `npm run build` - Build both client and server
- `npm run start` - Start the production server
- `npm run lint` - Lint both client and server

#### Server
- `npm run dev` - Start development server with hot reload
- `npm run start` - Start production server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint

#### Client
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Documentation

### Authentication Endpoints
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/logout` - Logout user
- `GET /api/v1/auth/me` - Get current user

### Health Check
- `GET /health` - Server health check

## Features

### Authentication
- User registration and login
- JWT-based authentication
- Protected routes
- Token blacklisting via Redis

### Security
- Helmet.js for security headers
- CORS configuration
- Rate limiting
- Password hashing with bcryptjs
- HTTP-only cookies

### Architecture
- Modular folder structure
- Centralized error handling
- Async handler utility
- Response formatter
- Absolute imports with `@/`

## Development Workflow

### Code Style
- Uses Prettier for code formatting
- ESLint for code quality
- TypeScript for type safety (frontend)

### Making Changes
1. Create a feature branch
2. Make your changes
3. Run `npm run lint` to check code quality
4. Commit your changes
5. Create a pull request

## Production Deployment

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm run start
```

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify network access if using MongoDB Atlas

### Redis Connection Issues
- Ensure Redis is running
- Check Redis URL in `.env`
- Verify port (default: 6379)

### Port Already in Use
- Server default: 5000
- Client default: 5173
- Change ports in `.env` or start files

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the LICENSE file for details.

## Support

For support, email support@example.com or open an issue on GitHub.

## Future Features

- Real-time feedback using WebSockets
- Interview scheduling and calendar
- Performance analytics dashboard
- Video/audio recording capability
- Collaborative feedback from multiple interviewers
- Interview templates and question banks
- Notification system
