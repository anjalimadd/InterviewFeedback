import { getRedisClient } from '../config/redis.js';
import { ApiError } from '../utils/responseFormatter.js';
import { HTTP_STATUS, REDIS_KEYS, BRUTE_FORCE_CONFIG, ERROR_MESSAGES } from '../config/constants.js';

export const checkBruteForce = async (email) => {
  const redis = getRedisClient();
  if (!redis) return;

  const key = `${REDIS_KEYS.BRUTE_FORCE}${email.toLowerCase()}`;
  const attempts = await redis.get(key);

  if (attempts && parseInt(attempts, 10) >= BRUTE_FORCE_CONFIG.MAX_ATTEMPTS) {
    throw new ApiError(
      HTTP_STATUS.TOO_MANY_REQUESTS,
      ERROR_MESSAGES.ACCOUNT_LOCKED
    );
  }
};

export const recordFailedAttempt = async (email) => {
  const redis = getRedisClient();
  if (!redis) return;

  const key = `${REDIS_KEYS.BRUTE_FORCE}${email.toLowerCase()}`;
  const current = await redis.incr(key);

  if (current === 1) {
    await redis.expire(key, BRUTE_FORCE_CONFIG.BLOCK_DURATION_SECONDS);
  }
};

export const resetAttempts = async (email) => {
  const redis = getRedisClient();
  if (!redis) return;

  const key = `${REDIS_KEYS.BRUTE_FORCE}${email.toLowerCase()}`;
  await redis.del(key);
};
