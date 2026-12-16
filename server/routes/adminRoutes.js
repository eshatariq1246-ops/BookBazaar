import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { adminOnly } from '../middleware/adminMiddleware.js';
import {
  getUsers,
  deleteUser,
  getAllBooks,
  approveBook,
  removeBook,
  getAllOrders,
  getStats,
} from '../controllers/adminController.js';
const router = express.Router();

router.use(protect, adminOnly);

router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);
router.get('/books', getAllBooks);
router.put('/books/:id/approve', approveBook);
router.delete('/books/:id', removeBook);
router.get('/orders', getAllOrders);
router.get('/stats', getStats);

export default router;