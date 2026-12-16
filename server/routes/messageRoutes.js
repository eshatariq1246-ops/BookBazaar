import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import {
  sendMessage,
  getInbox,
  markAsRead,
} from '../controllers/messageController.js';

const router = express.Router();

router.post('/', protect, sendMessage);
router.get('/', protect, getInbox);
router.put('/:id/read', protect, markAsRead);

export default router;