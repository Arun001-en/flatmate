import express from 'express';
import { getContacts, getConversation, sendMessage, markRead } from '../controllers/chatController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// /contacts must stay above /:receiverId
router.get('/contacts', authMiddleware, getContacts);
router.patch('/:senderId/read', authMiddleware, markRead);
router.get('/:receiverId', authMiddleware, getConversation);
router.post('/', authMiddleware, sendMessage);

export default router;