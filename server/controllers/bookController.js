import Book from '../models/Book.js';

// sirf yeh fields user bhej sakta hai
function pickFields(body) {
  const { title, author, subject, price, condition, image, description } = body;
  return { title, author, subject, price, condition, image, description };
}

// POST /api/books  (seller nayi book add kare)
export async function createBook(req, res, next) {
  try {
    const book = await Book.create({
      ...pickFields(req.body),
      seller: req.user._id,
    });
    res.status(201).json(book);
  } catch (err) {
    next(err);
  }
}

// GET /api/books/mine  (sirf apni books)
export async function getMyBooks(req, res, next) {
  try {
    const books = await Book.find({ seller: req.user._id }).sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    next(err);
  }
}

// PUT /api/books/:id  (sirf owner ya admin)
export async function updateBook(req, res, next) {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const isOwner = book.seller.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'You can only edit your own books' });
    }

    Object.assign(book, pickFields(req.body));
    await book.save();

    res.json(book);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/books/:id  (sirf owner ya admin)
export async function deleteBook(req, res, next) {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const isOwner = book.seller.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'You can only delete your own books' });
    }

    await book.deleteOne();
    res.json({ message: 'Book deleted' });
  } catch (err) {
    next(err);
  }
}