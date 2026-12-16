import Book from '../models/Book.js';

// search mein special characters se bachne ke liye
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// GET /api/books?search=&subject=&condition=&minPrice=&maxPrice=&sort=
export async function getBooks(req, res, next) {
  try {
    const { search, subject, condition, minPrice, maxPrice, sort } = req.query;

    const filter = { approved: true };

    if (search) {
      const regex = new RegExp(escapeRegex(search), 'i');
      filter.$or = [{ title: regex }, { author: regex }];
    }

    if (subject) {
      filter.subject = new RegExp(escapeRegex(subject), 'i');
    }

    if (condition) {
      filter.condition = condition;
    }

    if (minPrice && !isNaN(Number(minPrice))) {
      filter.price = { ...filter.price, $gte: Number(minPrice) };
    }
    if (maxPrice && !isNaN(Number(maxPrice))) {
      filter.price = { ...filter.price, $lte: Number(maxPrice) };
    }

    let sortBy = { createdAt: -1 }; // naya pehle
    if (sort === 'price_asc') sortBy = { price: 1 };
    if (sort === 'price_desc') sortBy = { price: -1 };

    const books = await Book.find(filter).sort(sortBy).populate('seller', 'name');

    res.json(books);
  } catch (err) {
    next(err);
  }
}

// GET /api/books/:id
export async function getBookById(req, res, next) {
  try {
    const book = await Book.findById(req.params.id).populate('seller', 'name');

    if (!book || !book.approved) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.json(book);
  } catch (err) {
    next(err);
  }
}