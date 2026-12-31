import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { config } from './config/env';
import { isDatabaseConfigured, testConnection } from './config/db';
import { errorMiddleware } from './middleware/error.middleware';
import router from './routes/index';

const app = express();

// ── Security middleware ───────────────────────────────────────────────────────
app.use(helmet());
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (curl, Postman, same-origin server checks)
      if (!origin || config.allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error(`Origin ${origin} is not allowed by CORS policy.`));
    },
    credentials: true,
  }),
);

// ── Body parsing ──────────────────────────────────────────────────────────────
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/health', async (_req, res) => {
  const configured = isDatabaseConfigured();
  const connected = configured ? await testConnection() : false;
  res.json({
    status: 'ok',
    database: !configured ? 'not_configured' : connected ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

// ── API routes ────────────────────────────────────────────────────────────────
app.use('/api/v1', router);

// ── 404 for unmatched API routes ─────────────────────────────────────────────
app.use('/api', (_req, res) => {
  res.status(404).json({
    success: false,
    error: { code: 'NOT_FOUND', message: 'API endpoint not found.' },
  });
});

// ── Error handling (must be last) ────────────────────────────────────────────
app.use(errorMiddleware);

// ── Start server only when executed directly ─────────────────────────────────
if (require.main === module) {
  app.listen(config.port, () => {
    console.log(`[DEVPATH API] Running on http://localhost:${config.port}`);
    console.log(`[DEVPATH API] Environment: ${config.nodeEnv}`);
    console.log(`[DEVPATH API] Allowed origins: ${config.allowedOrigins.join(', ')}`);
  });
}

export default app;
