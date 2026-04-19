import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from './routes/auth.routes.js';
import ticketRoutes from './routes/ticket.routes.js';
import { requestIdMiddleware } from './middleware/request-id.middleware.js';
import { apiRateLimiter } from './middleware/rate-limit.middleware.js';
import { httpLogger } from './utils/logger.js';

const app = express();

app.use(requestIdMiddleware);
app.use(httpLogger);
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: process.env.REQUEST_BODY_LIMIT || '100kb' }));
app.use(express.urlencoded({ extended: true, limit: process.env.REQUEST_BODY_LIMIT || '100kb' }));
app.use(apiRateLimiter);

app.use('/api/auth', authRoutes);
app.use('/api/tickets', ticketRoutes);

app.get('/', (req, res) => {
  res.send('Support Ticket System API is running...');
});

// Error handling middleware
app.use((err, req, res, next) => {
  req.log?.error({ err, requestId: req.id }, 'Unhandled request error');

  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    requestId: req.id,
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

export default app;
