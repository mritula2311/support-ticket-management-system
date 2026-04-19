import Ticket from '../models/Ticket.js';
import TicketComment from '../models/TicketComment.js';
import { createAuditLog } from '../utils/audit-log.utils.js';

const ensureTicketAccess = (ticket, user) => {
  if (!ticket) {
    return { ok: false, status: 404, message: 'Ticket not found' };
  }

  if (user.role === 'CUSTOMER' && String(ticket.customerId) !== String(user._id)) {
    return { ok: false, status: 403, message: 'Not authorized for this ticket' };
  }

  return { ok: true };
};

export const addTicketComment = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    const access = ensureTicketAccess(ticket, req.user);
    if (!access.ok) {
      return res.status(access.status).json({ message: access.message });
    }

    const body = String(req.body?.body || '').trim();
    if (!body) {
      return res.status(400).json({ message: 'Comment body is required' });
    }

    const requestedVisibility = req.body?.visibility;
    const visibility = req.user.role === 'AGENT' && requestedVisibility === 'INTERNAL' ? 'INTERNAL' : 'CUSTOMER';

    const comment = await TicketComment.create({
      ticketId: ticket._id,
      authorId: req.user._id,
      body,
      visibility,
    });

    await Ticket.findByIdAndUpdate(ticket._id, { $inc: { commentsCount: 1 } });

    await createAuditLog({
      requestId: req.id,
      actorId: req.user._id,
      action: 'TICKET_COMMENT_ADDED',
      entityType: 'Ticket',
      entityId: ticket._id,
      metadata: {
        commentId: comment._id,
        visibility,
      },
    });

    const populated = await TicketComment.findById(comment._id).populate('authorId', 'name email role');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTicketComments = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    const access = ensureTicketAccess(ticket, req.user);
    if (!access.ok) {
      return res.status(access.status).json({ message: access.message });
    }

    const filters = { ticketId: ticket._id };
    if (req.user.role === 'CUSTOMER') {
      filters.visibility = 'CUSTOMER';
    }

    const comments = await TicketComment.find(filters)
      .sort({ createdAt: 1 })
      .populate('authorId', 'name email role');

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
