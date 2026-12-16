import { useEffect, useState } from 'react';
import { apiRequest } from '../services/api.js';
import StarRating from './StarRating.jsx';

function ReviewList({ sellerId, refreshKey }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await apiRequest(`/api/reviews/seller/${sellerId}`);
        setReviews(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [sellerId, refreshKey]);

  if (loading) return <p>Loading reviews...</p>;
  if (error) return <p className="error">{error}</p>;
  if (reviews.length === 0) return <p>No reviews yet.</p>;

  return (
    <div>
      {reviews.map((r) => (
        <div className="card" key={r._id}>
          <strong>{r.reviewer?.name}</strong>
          <div>
            <StarRating value={r.rating} />
          </div>
          <p>{r.comment}</p>
          <small>{new Date(r.createdAt).toLocaleDateString()}</small>
        </div>
      ))}
    </div>
  );
}

export default ReviewList;