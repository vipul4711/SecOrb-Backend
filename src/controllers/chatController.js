import { chatWithOpenAI } from '../services/chatService.js';

export async function sendMessage(req, res, next) {
  try {
    const userId = req.user.id;
    const { messages } = req.body;
    if (!Array.isArray(messages)) return res.status(400).json({ error: 'messages must be an array' });
    const text = await chatWithOpenAI({ userId, messages });
    res.json({ reply: text });
  } catch (e) { next(e); }
}
