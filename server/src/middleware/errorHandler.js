import { HTTP_STATUS, ERROR_MESSAGES } from '../config/constants.js';
import logger from '../utils/logger.js';

// Global error handling middleware
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR; // Determine status code
  const message = err.message || ERROR_MESSAGES.INTERNAL_SERVER_ERROR; // Determine message

  logger.error('Error occurred', {
    statusCode,
    message,
    path: req.path,
    method: req.method,
    errors: err.errors || [],
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined, 
  });

  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    errors: err.errors || [],
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

export default errorHandler;
