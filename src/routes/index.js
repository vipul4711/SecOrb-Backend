import { Router } from 'express';
import { router as authRouter } from './auth.js';
import { router as platformRouter } from './platforms.js';
import { router as chatRouter } from './chat.js';

export const router = Router();

router.use('/auth', authRouter);
router.use('/platforms', platformRouter);
router.use('/chat', chatRouter);
