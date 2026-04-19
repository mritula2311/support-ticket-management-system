import { randomUUID } from 'node:crypto';

export const requestIdMiddleware = (req, res, next) => {
  const existingId = req.headers['x-request-id'];
  const requestId = typeof existingId === 'string' && existingId.trim() ? existingId : randomUUID();

  req.id = requestId;
  res.setHeader('x-request-id', requestId);

  next();
};
