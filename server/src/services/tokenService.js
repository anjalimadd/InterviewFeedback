import jwt from 'jsonwebtoken';
import { JWT_CONFIG, REDIS_KEYS } from '../config/constants.js';
import { getRedisClient } from '../config/redis.js';

export const generateAccessToken = (userId) => {
  return jwt.sign(
    { userId },
    JWT_CONFIG.ACCESS_SECRET,
    { expiresIn: JWT_CONFIG.ACCESS_EXPIRE }
  );
};

export const generateRefreshToken = (userId) => {
  return jwt.sign(
    { userId },
    JWT_CONFIG.REFRESH_SECRET,
    { expiresIn: JWT_CONFIG.REFRESH_EXPIRE }
  );
};

export const verifyAccessToken = (token) => {
  return jwt.verify(token, JWT_CONFIG.ACCESS_SECRET);
};

export const verifyRefreshToken = (token) => {
  return jwt.verify(token, JWT_CONFIG.REFRESH_SECRET);
};

export const blacklistAccessToken = async (token, expiresAt) => {
  const redis = getRedisClient();
  if (!redis) return;

  const ttl = expiresAt - Math.floor(Date.now() / 1000);
  if (ttl <= 0) return;

  const key = `${REDIS_KEYS.TOKEN_BLACKLIST}${token}`;
  await redis.setEx(key, ttl, '1');
};

export const isAccessTokenBlacklisted = async (token) => {
  const redis = getRedisClient();
  if (!redis) return false;

  const key = `${REDIS_KEYS.TOKEN_BLACKLIST}${token}`;
  const result = await redis.get(key);
  return result !== null;
};

export const storeRefreshToken = async (userId, token) => {
  const redis = getRedisClient();
  if (!redis) return;

  const ttl = 7 * 24 * 60 * 60; // 7 days in seconds
  const key = `${REDIS_KEYS.REFRESH_TOKEN}${userId}`;
  await redis.setEx(key, ttl, token);
};

export const getStoredRefreshToken = async (userId) => {
  const redis = getRedisClient();
  if (!redis) return null;

  const key = `${REDIS_KEYS.REFRESH_TOKEN}${userId}`;
  return redis.get(key);
};

export const deleteRefreshToken = async (userId) => {
  const redis = getRedisClient();
  if (!redis) return;

  const key = `${REDIS_KEYS.REFRESH_TOKEN}${userId}`;
  await redis.del(key);
};
