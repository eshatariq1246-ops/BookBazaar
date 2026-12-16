import express from 'express';
import {
  createBook,
  getMyBooks,
  updateBook,
  deleteBook,
} from '../controllers/bookController.js';
import { getBooks, getBookById } from '../controllers/browseController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Somaima: sab ke liye (login zaroori nahi)
router.get('/', getBooks);

// Taiyba: '/mine' ko '/:id' se PEHLE rakhna zaroori hai
router.get('/mine', protect, getMyBooks);

// Somaima
router.get('/:id', getBookById);

// Taiyba
router.post('/', protect, createBook);
router.put('/:id', protect, updateBook);
router.delete('/:id', protect, deleteBook);

export default router;