import OpenAI from 'openai';
import { userHasPlatform } from './platformService.js';

export async function chatWithOpenAI({ userId, messages }) {
  // Verify user connected the platform (username/password stored)
  const connected = await userHasPlatform({ userId, platformId: 'openai' });
  if (!connected) throw Object.assign(new Error('OpenAI not connected. Please login to the platform.'), { status: 400 });

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw Object.assign(new Error('Server missing OPENAI_API_KEY'), { status: 500 });
  const client = new OpenAI({ apiKey });
  const resp = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages,
    temperature: 0.3
  });
  const text = resp.choices?.[0]?.message?.content || '';
  return text;
}
