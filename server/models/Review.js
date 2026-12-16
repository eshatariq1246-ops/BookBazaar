import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    reviewer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true, maxlength: 300 },
  },
  { timestamps: true }
);

reviewSchema.index({ reviewer: 1, seller: 1 }, { unique: true });

export default mongoose.model('Review', reviewSchema);