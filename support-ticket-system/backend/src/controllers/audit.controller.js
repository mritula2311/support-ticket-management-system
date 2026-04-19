import AuditLog from '../models/AuditLog.js';

export const getAuditLogs = async (req, res) => {
  try {
    const page = Math.max(Number.parseInt(req.query.page || '1', 10), 1);
    const limit = Math.min(Math.max(Number.parseInt(req.query.limit || '25', 10), 1), 100);
    const skip = (page - 1) * limit;

    const filters = {};
    if (req.query.action) {
      filters.action = String(req.query.action);
    }
    if (req.query.entityType) {
      filters.entityType = String(req.query.entityType);
    }
    if (req.query.entityId) {
      filters.entityId = String(req.query.entityId);
    }
    if (req.query.requestId) {
      filters.requestId = String(req.query.requestId);
    }

    const [items, totalItems] = await Promise.all([
      AuditLog.find(filters)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('actorId', 'name email role'),
      AuditLog.countDocuments(filters),
    ]);

    res.json({
      items,
      pagination: {
        page,
        limit,
        totalItems,
        totalPages: Math.max(Math.ceil(totalItems / limit), 1),
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
