import User from '../models/User.js';
import Book from '../models/Book.js';
import Order from '../models/Order.js';

// GET /api/admin/users
export const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/users/:id
export const deleteUser = async (req, res, next) => {
  try {
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot delete yourself' });
    }
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'User deleted' });
  } catch (error) {
    next(error);
  }
};

// GET /api/admin/books
export const getAllBooks = async (req, res, next) => {
  try {
    const books = await Book.find()
      .populate('seller', 'name email')
      .sort({ createdAt: -1 });
    res.json(books);
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/books/:id/approve
export const approveBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    book.approved = true;
    await book.save();
    res.json(book);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/books/:id
export const removeBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json({ message: 'Book removed' });
  } catch (error) {
    next(error);
  }
};

// GET /api/admin/orders
export const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate('buyer', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// GET /api/admin/stats
export const getStats = async (req, res, next) => {
  try {
    const [users, books, orders, revenue] = await Promise.all([
      User.countDocuments(),
      Book.countDocuments(),
      Order.countDocuments(),
      Order.aggregate([{ $group: { _id: null, total: { $sum: '$total' } } }]),
    ]);

    res.json({
      users,
      books,
      orders,
      revenue: revenue[0] ? revenue[0].total : 0,
    });
  } catch (error) {
    next(error);
  }
};