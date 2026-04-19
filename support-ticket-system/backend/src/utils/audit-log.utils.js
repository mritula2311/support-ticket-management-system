import crypto from 'node:crypto';
import AuditLog from '../models/AuditLog.js';

const toStableJson = (value) => JSON.stringify(value, Object.keys(value).sort());

const buildHash = ({ prevHash, action, entityType, entityId, actorId, requestId, metadata, createdAt }) => {
  const payload = [
    prevHash || '',
    action,
    entityType,
    String(entityId),
    actorId ? String(actorId) : '',
    requestId || '',
    toStableJson(metadata || {}),
    createdAt.toISOString(),
  ].join('|');

  return crypto.createHash('sha256').update(payload).digest('hex');
};

export const createAuditLog = async ({ requestId = null, actorId = null, action, entityType, entityId, metadata = {} }) => {
  const latest = await AuditLog.findOne({}).sort({ createdAt: -1 }).select('hash');
  const createdAt = new Date();

  const log = await AuditLog.create({
    requestId,
    actorId,
    action,
    entityType,
    entityId: String(entityId),
    metadata,
    prevHash: latest?.hash || null,
    hash: buildHash({
      prevHash: latest?.hash || null,
      action,
      entityType,
      entityId,
      actorId,
      requestId,
      metadata,
      createdAt,
    }),
    createdAt,
  });

  return log;
};
