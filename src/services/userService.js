import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { query } from '../db/index.js';

export async function createUser({ email, password }) {
  const password_hash = await bcrypt.hash(password, 10);
  const { rows } = await query(
    `insert into users (email, password_hash) values ($1,$2) returning id, email, created_at`,
    [email, password_hash]
  );
  return rows[0];
}

export async function findUserByEmail(email) {
  const { rows } = await query(`select * from users where email=$1`, [email]);
  return rows[0] || null;
}

export async function validatePassword(user, password) {
  return bcrypt.compare(password, user.password_hash);
}

export function issueToken(user) {
  const payload = { sub: user.id, email: user.email };
  const token = jwt.sign(payload, process.env.APP_JWT_SECRET || 'change_me', { expiresIn: '2h' });
  return token;
}
