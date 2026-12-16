import express from 'express';
import {
  createOrder,
  getMyOrders,
  getSellingOrders,
  getOrderById,
  updateOrderStatus,
} from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, createOrder);

// zaroori: '/mine' aur '/selling' ko '/:id' se PEHLE rakhna hai
router.get('/mine', protect, getMyOrders);
router.get('/selling', protect, getSellingOrders);

router.get('/:id', protect, getOrderById);
router.put('/:id/status', protect, updateOrderStatus);

export default router;