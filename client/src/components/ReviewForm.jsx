import { useState } from 'react';
import { apiRequest } from '../services/api.js';
import StarRating from './StarRating.jsx';

function ReviewForm({ sellerId, onSubmitted }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (rating === 0) {
      setError('Please select a rating');
      return;
    }
    if (comment.trim().length < 5) {
      setError('Comment must be at least 5 characters');
      return;
    }

    try {
      setLoading(true);
      await apiRequest('/api/reviews', 'POST', {
        sellerId,
        rating,
        comment,
      });
      setSuccess('Review submitted');
      setRating(0);
      setComment('');
      if (onSubmitted) onSubmitted();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Review this seller</h3>
      <StarRating value={rating} onChange={setRating} />
      <textarea
        placeholder="Write your review (max 300 characters)"
        maxLength={300}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      {error && <p className="error">{error}</p>}
      {success && <p className="success-box">{success}</p>}
      <button className="btn" type="submit" disabled={loading}>
        {loading ? 'Submitting...' : 'Submit review'}
      </button>
    </form>
  );
}

export default ReviewForm;