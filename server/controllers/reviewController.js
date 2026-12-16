import Review from '../models/Review.js';

export const createReview = async (req, res, next) => {
  try {
    const { sellerId, rating, comment } = req.body;

    if (!sellerId || !rating || !comment || !comment.trim()) {
      return res
        .status(400)
        .json({ message: 'Seller, rating and comment are required' });
    }

    if (sellerId.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot review yourself' });
    }

    const exists = await Review.findOne({
      reviewer: req.user._id,
      seller: sellerId,
    });
    if (exists) {
      return res
        .status(400)
        .json({ message: 'You already reviewed this seller' });
    }

    const review = await Review.create({
      reviewer: req.user._id,
      seller: sellerId,
      rating,
      comment: comment.trim(),
    });

    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
};

export const getSellerReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ seller: req.params.sellerId })
      .populate('reviewer', 'name')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    next(error);
  }
};