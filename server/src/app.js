import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser'; // Parse cookies from the request
import helmet from 'helmet'; // Secure the HTTP headers
import compression from 'compression';
import morgan from 'morgan'; // Log the requests
import rateLimit from 'express-rate-limit'; // Limit the number of requests from an IP address

import { API_PREFIX, RATE_LIMIT_CONFIG } from './config/constants.js';
import errorHandler from './middleware/errorHandler.js';
import authRoutes from './routes/authRoutes.js';
import healthRoutes from './routes/healthRoutes.js';

const app = express(); 

// Trust proxy - important for rate limiting behind reverse proxies
app.set('trust proxy', 1); // user can trust the proxy not express server directly

// Security middleware
app.use(helmet()); // Add security headers to the response

// Compression middleware
app.use(compression());

// CORS middleware
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Request logging
app.use(morgan('combined'));

// Body parsers
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ limit: '16kb', extended: true }));

// Cookie parser
app.use(cookieParser());

// Rate limiting
const limiter = rateLimit({
  windowMs: RATE_LIMIT_CONFIG.WINDOW_MS,
  max: RATE_LIMIT_CONFIG.MAX_REQUESTS,
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

// Health check route (no API prefix)
app.use('/', healthRoutes);

// API routes with versioning
app.use(`${API_PREFIX}/auth`, authRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    statusCode: 404,
    message: 'Route not found',
  });
});

// Global error handler (should be last)
app.use(errorHandler);

export default app;
