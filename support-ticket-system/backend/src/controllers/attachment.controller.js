import fs from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import Attachment from '../models/Attachment.js';
import Ticket from '../models/Ticket.js';
import { signDownloadToken, signUploadToken, verifySignedToken } from '../utils/attachment-signing.utils.js';
import { runBasicVirusScan } from '../utils/virus-scan.utils.js';
import { createAuditLog } from '../utils/audit-log.utils.js';

const uploadsRoot = path.resolve(process.cwd(), 'support-ticket-system', 'backend', 'uploads');

const sanitizeName = (name) => String(name || 'file.bin').replace(/[^a-zA-Z0-9._-]/g, '_');

const ensureTicketAccess = (ticket, user) => {
  if (!ticket) {
    return { ok: false, status: 404, message: 'Ticket not found' };
  }

  if (user.role === 'CUSTOMER' && String(ticket.customerId) !== String(user._id)) {
    return { ok: false, status: 403, message: 'Not authorized for this ticket' };
  }

  return { ok: true };
};

export const createAttachmentUploadUrl = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    const access = ensureTicketAccess(ticket, req.user);
    if (!access.ok) {
      return res.status(access.status).json({ message: access.message });
    }

    const originalName = sanitizeName(req.body?.originalName);
    const mimeType = String(req.body?.mimeType || 'application/octet-stream');
    const expectedSize = Number(req.body?.size || 0);

    const key = `${ticket._id}/${Date.now()}-${randomUUID()}-${originalName}`;

    const attachment = await Attachment.create({
      ticketId: ticket._id,
      uploadedBy: req.user._id,
      key,
      originalName,
      mimeType,
      size: expectedSize,
      status: 'PENDING',
    });

    const token = signUploadToken({
      attachmentId: String(attachment._id),
      ticketId: String(ticket._id),
      userId: String(req.user._id),
    });

    await createAuditLog({
      requestId: req.id,
      actorId: req.user._id,
      action: 'ATTACHMENT_UPLOAD_URL_CREATED',
      entityType: 'Ticket',
      entityId: ticket._id,
      metadata: {
        attachmentId: attachment._id,
        originalName,
      },
    });

    res.status(201).json({
      attachmentId: attachment._id,
      uploadUrl: `/api/tickets/attachments/upload/${attachment._id}?token=${token}`,
      expiresInSeconds: 600,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const uploadAttachmentBinary = async (req, res) => {
  try {
    const token = req.query?.token;
    if (!token) {
      return res.status(400).json({ message: 'Signed token is required' });
    }

    const payload = verifySignedToken(token);
    if (payload.type !== 'attachment-upload' || payload.attachmentId !== req.params.attachmentId) {
      return res.status(401).json({ message: 'Invalid upload token' });
    }

    const attachment = await Attachment.findById(req.params.attachmentId);
    if (!attachment) {
      return res.status(404).json({ message: 'Attachment not found' });
    }

    if (attachment.status !== 'PENDING') {
      return res.status(400).json({ message: 'Attachment is already processed' });
    }

    const fileBuffer = req.body;
    if (!fileBuffer || fileBuffer.length === 0) {
      return res.status(400).json({ message: 'File body is required' });
    }

    const scan = runBasicVirusScan({ originalName: attachment.originalName, buffer: fileBuffer });

    if (!scan.clean) {
      attachment.status = 'INFECTED';
      attachment.scanResult = scan.reason;
      await attachment.save();

      await createAuditLog({
        action: 'ATTACHMENT_INFECTED',
        entityType: 'Ticket',
        entityId: attachment.ticketId,
        metadata: {
          attachmentId: attachment._id,
          reason: scan.reason,
        },
      });

      return res.status(422).json({ message: 'Virus scan failed', reason: scan.reason });
    }

    const filePath = path.join(uploadsRoot, attachment.key);
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, fileBuffer);

    attachment.status = 'CLEAN';
    attachment.scanResult = scan.reason;
    attachment.storagePath = filePath;
    attachment.size = fileBuffer.length;
    await attachment.save();

    await Ticket.findByIdAndUpdate(attachment.ticketId, { $inc: { attachmentsCount: 1 } });

    await createAuditLog({
      action: 'ATTACHMENT_UPLOADED',
      entityType: 'Ticket',
      entityId: attachment.ticketId,
      metadata: {
        attachmentId: attachment._id,
        size: attachment.size,
      },
    });

    res.json({
      message: 'Attachment uploaded and scanned successfully',
      attachmentId: attachment._id,
      status: attachment.status,
    });
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired upload token' });
  }
};

export const listTicketAttachments = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    const access = ensureTicketAccess(ticket, req.user);
    if (!access.ok) {
      return res.status(access.status).json({ message: access.message });
    }

    const attachments = await Attachment.find({ ticketId: ticket._id, status: 'CLEAN' }).sort({ createdAt: -1 });
    res.json(attachments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createAttachmentDownloadUrl = async (req, res) => {
  try {
    const attachment = await Attachment.findById(req.params.attachmentId);
    if (!attachment || attachment.status !== 'CLEAN') {
      return res.status(404).json({ message: 'Attachment not found' });
    }

    const ticket = await Ticket.findById(attachment.ticketId);
    const access = ensureTicketAccess(ticket, req.user);
    if (!access.ok) {
      return res.status(access.status).json({ message: access.message });
    }

    const token = signDownloadToken({
      attachmentId: String(attachment._id),
      ticketId: String(ticket._id),
      userId: String(req.user._id),
    });

    res.json({
      attachmentId: attachment._id,
      fileName: attachment.originalName,
      downloadUrl: `/api/tickets/attachments/download/${attachment._id}?token=${token}`,
      expiresInSeconds: 600,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const downloadAttachment = async (req, res) => {
  try {
    const token = req.query?.token;
    if (!token) {
      return res.status(400).json({ message: 'Signed token is required' });
    }

    const payload = verifySignedToken(token);
    if (payload.type !== 'attachment-download' || payload.attachmentId !== req.params.attachmentId) {
      return res.status(401).json({ message: 'Invalid download token' });
    }

    const attachment = await Attachment.findById(req.params.attachmentId);
    if (!attachment || attachment.status !== 'CLEAN' || !attachment.storagePath) {
      return res.status(404).json({ message: 'Attachment not found' });
    }

    const fileBuffer = await fs.readFile(attachment.storagePath);
    res.setHeader('Content-Type', attachment.mimeType || 'application/octet-stream');
    res.setHeader('Content-Disposition', `attachment; filename="${attachment.originalName}"`);
    res.send(fileBuffer);
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired download token' });
  }
};
