import mongoose from 'mongoose';

const attachmentSchema = new mongoose.Schema(
  {
    ticketId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Ticket',
      required: true,
      index: true,
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    key: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    originalName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 255,
    },
    mimeType: {
      type: String,
      default: 'application/octet-stream',
    },
    size: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['PENDING', 'CLEAN', 'INFECTED'],
      default: 'PENDING',
      index: true,
    },
    storagePath: {
      type: String,
      default: null,
    },
    scanResult: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

attachmentSchema.index({ ticketId: 1, createdAt: -1 });

const Attachment = mongoose.model('Attachment', attachmentSchema);
export default Attachment;
