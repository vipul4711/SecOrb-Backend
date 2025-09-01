import { createUser, findUserByEmail, validatePassword, issueToken } from '../services/userService.js';

export async function register(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
    const existing = await findUserByEmail(email);
    if (existing) return res.status(409).json({ error: 'User already exists' });
    const user = await createUser({ email, password });
    const token = issueToken(user);
    res.json({ token, user: { id: user.id, email: user.email } });
  } catch (e) { next(e); }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
    const user = await findUserByEmail(email);
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await validatePassword(user, password);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
    const token = issueToken(user);
    res.json({ token, user: { id: user.id, email: user.email } });
  } catch (e) { next(e); }
}
