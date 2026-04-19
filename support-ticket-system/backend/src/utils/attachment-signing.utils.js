import jwt from 'jsonwebtoken';

const getSecret = () => process.env.ATTACHMENT_SIGNING_SECRET || process.env.JWT_SECRET;

const signToken = (payload, expiresIn = '10m') => jwt.sign(payload, getSecret(), { expiresIn });

export const signUploadToken = ({ attachmentId, ticketId, userId }) => signToken({
  type: 'attachment-upload',
  attachmentId,
  ticketId,
  userId,
});

export const signDownloadToken = ({ attachmentId, ticketId, userId }) => signToken({
  type: 'attachment-download',
  attachmentId,
  ticketId,
  userId,
});

export const verifySignedToken = (token) => jwt.verify(token, getSecret());
