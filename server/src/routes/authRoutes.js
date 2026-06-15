import express from 'express';
import { register, login, logout, getCurrentUser, refresh } from '../controllers/authController.js';
import { verifyAuth } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', verifyAuth, logout);
router.get('/me', verifyAuth, getCurrentUser);
router.post('/refresh', refresh);

export default router;
