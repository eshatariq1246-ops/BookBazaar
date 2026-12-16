import { useState, useEffect } from 'react';
import { apiRequest } from '../services/api.js';
import BookCard from '../components/BookCard.jsx';
import Alert from '../components/Alert.jsx';
import '../styles/browse.css';

function Wishlist() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function loadWishlist() {
      try {
        const data = await apiRequest('/api/wishlist');
        setItems(data);
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    }

    loadWishlist();
  }, []);

  async function removeBook(bookId) {
    try {
      await apiRequest('/api/wishlist/' + bookId, 'DELETE');
      setItems(items.filter((item) => item.book._id !== bookId));
      setMessage('Removed from wishlist');
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return <p className="loader">Loading...</p>;
  }

  return (
    <div className="page">
      <h2>My Wishlist</h2>

      <Alert type="success" message={message} />
      <Alert type="error" message={error} />

      {items.length === 0 && !error && (
        <p className="empty-state">Your wishlist is empty. Save some books from Browse!</p>
      )}

      <div className="grid">
        {items.map((item) => (
          <BookCard
            key={item._id}
            book={item.book}
            saved={true}
            onToggle={() => removeBook(item.book._id)}
          />
        ))}
      </div>
    </div>
  );
}

export default Wishlist;