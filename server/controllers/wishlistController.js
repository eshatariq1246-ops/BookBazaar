import Wishlist from '../models/Wishlist.js';
import Book from '../models/Book.js';

// GET /api/wishlist
export async function getWishlist(req, res, next) {
  try {
    const items = await Wishlist.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .populate('book');

    // jo book delete ho chuki ho usay hata dein
    res.json(items.filter((item) => item.book));
  } catch (err) {
    next(err);
  }
}

// POST /api/wishlist   body: { bookId }
export async function addToWishlist(req, res, next) {
  try {
    const { bookId } = req.body;

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const exists = await Wishlist.findOne({ user: req.user._id, book: bookId });
    if (exists) {
      return res.status(400).json({ message: 'Already in your wishlist' });
    }

    const item = await Wishlist.create({ user: req.user._id, book: bookId });
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/wishlist/:bookId
export async function removeFromWishlist(req, res, next) {
  try {
    await Wishlist.findOneAndDelete({
      user: req.user._id,
      book: req.params.bookId,
    });

    res.json({ message: 'Removed from wishlist' });
  } catch (err) {
    next(err);
  }
}