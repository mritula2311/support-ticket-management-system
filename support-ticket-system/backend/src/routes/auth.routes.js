import express from 'express';
import { registerUser, loginUser, getUserProfile, getAllAgents } from '../controllers/auth.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { requireRole } from '../middleware/role.middleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getUserProfile);
router.get('/agents', protect, requireRole('AGENT'), getAllAgents);

export default router;
