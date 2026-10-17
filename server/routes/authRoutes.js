import express from 'express';
import {
  register, login, getMe, updateProfile, getUsers, getUserCount,
} from '../controllers/authController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', authMiddleware, getMe);
router.put('/profile', authMiddleware, updateProfile);
router.get('/users', authMiddleware, getUsers);
router.get('/count', getUserCount);

export default router;