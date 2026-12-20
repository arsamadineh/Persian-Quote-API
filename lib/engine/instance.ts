import { randomUUID } from 'node:crypto';
import { TighEngine } from 'tigh';
import { registerRoutes } from './routes';

export const engine = new TighEngine({
  cache: {
    maxSize: 5000,
    defaultTTL: 30000,
    checkInterval: 15000,
  },
  rateLimit: {
    windowMs: 60000,
    maxRequests: 120,
    strategy: 'gcra',
  },
  circuitBreaker: {
    failureThreshold: 5,
    recoveryTimeout: 30000,
    halfOpenMaxAttempts: 3,
    monitoringPeriod: 60000,
  },
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    headers: ['Content-Type', 'Authorization', 'X-Request-Id', 'X-Api-Key'],
    maxAge: 86400,
  },
});

// هر پاسخ شناسهٔ یکتا و زمان پردازش خودش را دارد، چه از کش بیاید چه نه.
engine.use(async (req, next) => {
  const started = performance.now();
  const response = await next();
  return {
    ...response,
    headers: {
      ...response.headers,
      'x-request-id': req.headers['x-request-id'] || randomUUID(),
      'x-response-time': `${(performance.now() - started).toFixed(2)}ms`,
    },
  };
});

// ثبت یک‌باره تمام اندپوینت‌ها روی موتور (هنگام بارگذاری ماژول)
registerRoutes(engine);

export { createNextHandler } from './adapter-next';
export default engine;
