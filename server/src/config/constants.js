export const API_VERSION = 'v1';
export const API_PREFIX = `/api/${API_VERSION}`;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
};

export const ERROR_MESSAGES = {
  INTERNAL_SERVER_ERROR: 'Internal server error',
  NOT_FOUND: 'Resource not found',
  BAD_REQUEST: 'Bad request',
  UNAUTHORIZED: 'Unauthorized access',
  FORBIDDEN: 'Access forbidden',
  INVALID_CREDENTIALS: 'Invalid email or password',
  USER_EXISTS: 'User already exists',
  USER_NOT_FOUND: 'User not found',
  INVALID_TOKEN: 'Invalid or expired token',
  TOKEN_REQUIRED: 'Authentication token required',
  RATE_LIMIT_EXCEEDED: 'Too many requests, please try again later',
  ACCOUNT_LOCKED: 'Account temporarily locked. Try again in 15 minutes.',
};

export const SUCCESS_MESSAGES = {
  OK: 'Success',
  CREATED: 'Resource created successfully',
  UPDATED: 'Resource updated successfully',
  DELETED: 'Resource deleted successfully',
  LOGIN_SUCCESS: 'Login successful',
  LOGOUT_SUCCESS: 'Logout successful',
};

export const REDIS_KEYS = {
  TOKEN_BLACKLIST: 'token:blacklist:',
  REFRESH_TOKEN: 'refresh:token:',
  BRUTE_FORCE: 'brute_force:',
  RATE_LIMIT: 'ratelimit:',
  CACHE: 'cache:',
  SESSION: 'session:',
};

export const JWT_CONFIG = {
  ACCESS_SECRET: process.env.JWT_SECRET || 'your-access-secret-key',
  REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'your-refresh-secret-key',
  ACCESS_EXPIRE: process.env.JWT_ACCESS_EXPIRE || '15m',
  REFRESH_EXPIRE: process.env.JWT_REFRESH_EXPIRE || '7d',
};

export const BRUTE_FORCE_CONFIG = {
  MAX_ATTEMPTS: 5,
  BLOCK_DURATION_SECONDS: 15 * 60, // 15 minutes
};

export const RATE_LIMIT_CONFIG = {
  WINDOW_MS: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10),
  MAX_REQUESTS: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10),
};
