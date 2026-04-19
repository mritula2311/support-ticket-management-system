import mongoose from 'mongoose';

const ticketCommentSchema = new mongoose.Schema(
  {
    ticketId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Ticket',
      required: true,
      index: true,
    },
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    body: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 2000,
    },
    visibility: {
      type: String,
      enum: ['CUSTOMER', 'INTERNAL'],
      default: 'CUSTOMER',
      index: true,
    },
  },
  { timestamps: true }
);

ticketCommentSchema.index({ ticketId: 1, createdAt: 1 });

const TicketComment = mongoose.model('TicketComment', ticketCommentSchema);
export default TicketComment;
