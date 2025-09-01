import { listPlatforms, upsertUserPlatformCredentials } from '../services/platformService.js';

export async function getPlatforms(_req, res, next) {
  try {
    const platforms = await listPlatforms();
    res.json({ platforms });
  } catch (e) { next(e); }
}

export async function connectOpenAI(req, res, next) {
  try {
    const userId = req.user.id;
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ error: 'username and password required' });
    await upsertUserPlatformCredentials({ userId, platformId: 'openai', username, password });
    res.json({ ok: true });
  } catch (e) { next(e); }
}
