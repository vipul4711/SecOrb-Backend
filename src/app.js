import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

import { router as apiRouter } from './routes/index.js';

const app = express();

const PORT = process.env.PORT || 4000;
const origins = (process.env.CORS_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);

app.use(helmet());
app.use(express.json({ limit: '1mb' }));
app.use(cors({ origin: origins.length ? origins : true, credentials: true }));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', name: 'secorb-server' });
});

app.use('/api', apiRouter);

app.use((err, _req, res, _next) => {
  // Minimal error handler
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`SECorb backend running on :${PORT}`);
});
