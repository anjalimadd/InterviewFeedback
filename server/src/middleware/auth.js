import { HTTP_STATUS, ERROR_MESSAGES } from '../config/constants.js';
import { ApiError } from '../utils/responseFormatter.js';
import asyncHandler from '../utils/asyncHandler.js';
import { verifyAccessToken, isAccessTokenBlacklisted } from '../services/tokenService.js';

const verifyAuth = asyncHandler(async (req, res, next) => {
  try {
    const token = req.cookies?.accessToken || req.headers.authorization?.split(' ')[1];

    if (!token) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, ERROR_MESSAGES.TOKEN_REQUIRED);
    }

    const isBlacklisted = await isAccessTokenBlacklisted(token);
    if (isBlacklisted) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, ERROR_MESSAGES.INVALID_TOKEN);
    }

    const decoded = verifyAccessToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, ERROR_MESSAGES.INVALID_TOKEN);
  }
});

export { verifyAuth };
