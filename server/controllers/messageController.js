import Message from '../models/Message.js';
import Book from '../models/Book.js';

// POST /api/messages
export const sendMessage = async (req, res, next) => {
  try {
    const { bookId, text } = req.body;

    if (!bookId || !text || !text.trim()) {
      return res
        .status(400)
        .json({ message: 'Book and message text are required' });
    }

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    if (book.seller.toString() === req.user._id.toString()) {
      return res
        .status(400)
        .json({ message: 'You cannot send a message to yourself' });
    }

    const message = await Message.create({
      sender: req.user._id,
      receiver: book.seller,
      book: book._id,
      text: text.trim(),
    });

    res.status(201).json(message);
  } catch (error) {
    next(error);
  }
};

// GET /api/messages  (inbox: messages I received)
export const getInbox = async (req, res, next) => {
  try {
    const messages = await Message.find({ receiver: req.user._id })
      .populate('sender', 'name email')
      .populate('book', 'title')
      .sort({ createdAt: -1 });

    res.json(messages);
  } catch (error) {
    next(error);
  }
};

// PUT /api/messages/:id/read
export const markAsRead = async (req, res, next) => {
  try {
    const message = await Message.findById(req.params.id);

    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    if (message.receiver.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not allowed' });
    }

    message.read = true;
    await message.save();

    res.json(message);
  } catch (error) {
    next(error);
  }
};