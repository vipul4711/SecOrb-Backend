import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { getPlatforms, connectOpenAI } from '../controllers/platformController.js';

export const router = Router();

router.get('/', requireAuth, getPlatforms);
router.post('/openai/connect', requireAuth, connectOpenAI);
