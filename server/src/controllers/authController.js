import User from '../models/User.js';
import { HTTP_STATUS, ERROR_MESSAGES, SUCCESS_MESSAGES } from '../config/constants.js';
import { ApiResponse, ApiError } from '../utils/responseFormatter.js';
import asyncHandler from '../utils/asyncHandler.js';
import jwt from 'jsonwebtoken';
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  blacklistAccessToken,
  storeRefreshToken,
  getStoredRefreshToken,
  deleteRefreshToken,
} from '../services/tokenService.js';
import {
  checkBruteForce,
  recordFailedAttempt,
  resetAttempts,
} from '../middleware/bruteForce.js';

// Register user
const register = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, password, confirmPassword } = req.body;

  if (!firstName || !lastName || !email || !password) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'All fields are required');
  }

  if (password !== confirmPassword) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Passwords do not match');
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(HTTP_STATUS.CONFLICT, ERROR_MESSAGES.USER_EXISTS);
  }

  const user = await User.create({
    firstName,
    lastName,
    email,
    password,
  });

  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);

  await storeRefreshToken(user._id.toString(), refreshToken);

  res
    .status(HTTP_STATUS.CREATED)
    .cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000,
    })
    .cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/api/v1/auth/refresh',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })
    .json(
      new ApiResponse(HTTP_STATUS.CREATED, {
        user: user.toJSON(),
        token: accessToken,
      }, SUCCESS_MESSAGES.CREATED)
    );
});

// Login user
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Email and password are required');
  }

  await checkBruteForce(email);

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    await recordFailedAttempt(email);
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, ERROR_MESSAGES.INVALID_CREDENTIALS);
  }

  const isPasswordMatch = await user.comparePassword(password);
  if (!isPasswordMatch) {
    await recordFailedAttempt(email);
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, ERROR_MESSAGES.INVALID_CREDENTIALS);
  }

  await resetAttempts(email);

  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);

  await storeRefreshToken(user._id.toString(), refreshToken);

  res
    .status(HTTP_STATUS.OK)
    .cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000,
    })
    .cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/api/v1/auth/refresh',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })
    .json(
      new ApiResponse(HTTP_STATUS.OK, {
        user: user.toJSON(),
        token: accessToken,
      }, SUCCESS_MESSAGES.LOGIN_SUCCESS)
    );
});

// Logout user
const logout = asyncHandler(async (req, res) => {
  const accessToken = req.cookies?.accessToken || req.headers.authorization?.split(' ')[1];

  if (accessToken) {
    const decoded = jwt.decode(accessToken);
    if (decoded) {
      await blacklistAccessToken(accessToken, decoded.exp);
    }
  }

  await deleteRefreshToken(req.user.userId);

  res.clearCookie('accessToken');
  res.clearCookie('refreshToken', { path: '/api/v1/auth/refresh' });

  res.json(
    new ApiResponse(HTTP_STATUS.OK, {}, SUCCESS_MESSAGES.LOGOUT_SUCCESS)
  );
});

// Get current user
const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.userId);

  if (!user) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, ERROR_MESSAGES.USER_NOT_FOUND);
  }

  res.json(
    new ApiResponse(HTTP_STATUS.OK, user.toJSON(), SUCCESS_MESSAGES.OK)
  );
});

// Refresh access token
const refresh = asyncHandler(async (req, res) => {
  const incomingRefreshToken = req.cookies?.refreshToken;

  if (!incomingRefreshToken) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, ERROR_MESSAGES.TOKEN_REQUIRED);
  }

  const decoded = verifyRefreshToken(incomingRefreshToken);

  const storedToken = await getStoredRefreshToken(decoded.userId);
  if (!storedToken || storedToken !== incomingRefreshToken) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, ERROR_MESSAGES.INVALID_TOKEN);
  }

  const newAccessToken = generateAccessToken(decoded.userId);

  res.cookie('accessToken', newAccessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 15 * 60 * 1000,
  });

  res.json(
    new ApiResponse(HTTP_STATUS.OK, { token: newAccessToken }, 'Token refreshed successfully')
  );
});

export { register, login, logout, getCurrentUser, refresh };
