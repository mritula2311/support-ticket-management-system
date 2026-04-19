import rateLimit from 'express-rate-limit';

const isTest = process.env.NODE_ENV === 'test';
const WINDOW_MS = Number.parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10);
const MAX_REQUESTS = Number.parseInt(process.env.RATE_LIMIT_MAX || (isTest ? '100000' : '200'), 10);
const AUTH_MAX_REQUESTS = Number.parseInt(process.env.AUTH_RATE_LIMIT_MAX || (isTest ? '100000' : '20'), 10);

const standardConfig = {
  windowMs: WINDOW_MS,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: 'Too many requests, please try again later.',
  },
};

export const apiRateLimiter = rateLimit({
  ...standardConfig,
  max: MAX_REQUESTS,
  skip: (req) => req.path === '/',
});

export const authRateLimiter = rateLimit({
  ...standardConfig,
  max: AUTH_MAX_REQUESTS,
  skipSuccessfulRequests: true,
  message: {
    message: 'Too many authentication attempts, please try again later.',
  },
});
