import Order from '../models/Order.js';
import Book from '../models/Book.js';

// POST /api/orders   body: { bookIds, address, phone }
export async function createOrder(req, res, next) {
  try {
    const { address, phone } = req.body;
    const bookIds = Array.isArray(req.body.bookIds) ? [...new Set(req.body.bookIds)] : [];

    if (bookIds.length === 0) {
      return res.status(400).json({ message: 'Your cart is empty' });
    }

    const books = await Book.find({ _id: { $in: bookIds }, approved: true });

    if (books.length !== bookIds.length) {
      return res.status(400).json({ message: 'Some books are no longer available' });
    }

    const buyingOwnBook = books.some(
      (b) => b.seller.toString() === req.user._id.toString()
    );
    if (buyingOwnBook) {
      return res.status(400).json({ message: 'You cannot buy your own book' });
    }

    const items = books.map((b) => ({
      book: b._id,
      title: b.title,
      price: b.price,
      seller: b.seller,
    }));

    const total = items.reduce((sum, item) => sum + item.price, 0);

    const order = await Order.create({
      buyer: req.user._id,
      items,
      total,
      address,
      phone,
    });

    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
}

// GET /api/orders/mine  (jo books maine kharidi)
export async function getMyOrders(req, res, next) {
  try {
    const orders = await Order.find({ buyer: req.user._id })
      .sort({ createdAt: -1 })
      .populate('items.seller', 'name');

    res.json(orders);
  } catch (err) {
    next(err);
  }
}

// GET /api/orders/selling  (jin orders mein meri books hain)
export async function getSellingOrders(req, res, next) {
  try {
    const orders = await Order.find({ 'items.seller': req.user._id })
      .sort({ createdAt: -1 })
      .populate('buyer', 'name email');

    // har seller ko sirf apni books wale items dikhayein
    const result = orders.map((order) => {
      const obj = order.toObject();
      obj.items = obj.items.filter(
        (item) => item.seller.toString() === req.user._id.toString()
      );
      obj.total = obj.items.reduce((sum, item) => sum + item.price, 0);
      return obj;
    });

    res.json(result);
  } catch (err) {
    next(err);
  }
}

// GET /api/orders/:id  (buyer, seller ya admin)
export async function getOrderById(req, res, next) {
  try {
    const order = await Order.findById(req.params.id).populate('buyer', 'name email');
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const isBuyer = order.buyer._id.toString() === req.user._id.toString();
    const isSeller = order.items.some(
      (item) => item.seller.toString() === req.user._id.toString()
    );

    if (!isBuyer && !isSeller && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not allowed to view this order' });
    }

    res.json(order);
  } catch (err) {
    next(err);
  }
}

// PUT /api/orders/:id/status   body: { status }   (sirf seller ya admin)
export async function updateOrderStatus(req, res, next) {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const isSeller = order.items.some(
      (item) => item.seller.toString() === req.user._id.toString()
    );

    if (!isSeller && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Only the seller or admin can change status' });
    }

    if (!['Pending', 'Confirmed', 'Completed'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    order.status = status;
    await order.save();

    res.json(order);
  } catch (err) {
    next(err);
  }
}