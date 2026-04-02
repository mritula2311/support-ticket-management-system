import express from 'express';
import { 
  createTicket, 
  getMyTickets, 
  getAssignedTickets, 
  getAllTickets, 
  updateTicketStatus, 
  reassignTicket 
} from '../controllers/ticket.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { requireRole } from '../middleware/role.middleware.js';

const router = express.Router();

router.post('/', protect, requireRole('CUSTOMER'), createTicket);
router.get('/my', protect, requireRole('CUSTOMER'), getMyTickets);

router.get('/', protect, requireRole('AGENT'), getAssignedTickets);
router.get('/all', protect, requireRole('AGENT'), getAllTickets);
router.patch('/:id/status', protect, requireRole('AGENT'), updateTicketStatus);
router.patch('/:id/reassign', protect, requireRole('AGENT'), reassignTicket);

export default router;
