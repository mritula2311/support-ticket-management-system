import mongoose from 'mongoose';

const denyMutation = function denyMutation(next) {
  next(new Error('Audit logs are immutable and cannot be modified or deleted.'));
};

const auditLogSchema = new mongoose.Schema(
  {
    requestId: {
      type: String,
      default: null,
      index: true,
    },
    actorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    action: {
      type: String,
      required: true,
      index: true,
    },
    entityType: {
      type: String,
      required: true,
      index: true,
    },
    entityId: {
      type: String,
      required: true,
      index: true,
    },
    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    prevHash: {
      type: String,
      default: null,
    },
    hash: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
  },
  { timestamps: true }
);

auditLogSchema.index({ createdAt: -1 });
auditLogSchema.index({ entityType: 1, entityId: 1, createdAt: -1 });

auditLogSchema.pre('updateOne', denyMutation);
auditLogSchema.pre('updateMany', denyMutation);
auditLogSchema.pre('findOneAndUpdate', denyMutation);
auditLogSchema.pre('deleteOne', denyMutation);
auditLogSchema.pre('deleteMany', denyMutation);
auditLogSchema.pre('findOneAndDelete', denyMutation);

const AuditLog = mongoose.model('AuditLog', auditLogSchema);
export default AuditLog;
