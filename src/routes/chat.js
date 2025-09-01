import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { sendMessage } from '../controllers/chatController.js';

export const router = Router();

router.post('/send', requireAuth, sendMessage);
