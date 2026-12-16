import AddToCartButton from '../components/AddToCartButton.jsx';
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { apiRequest } from '../services/api.js';
import useWishlist from '../hooks/useWishlist.js';
import useAuth from '../hooks/useAuth.js';
import BookDetailsView from '../components/BookDetailsView.jsx';
import WishlistButton from '../components/WishlistButton.jsx';
import Alert from '../components/Alert.jsx';
import '../styles/browse.css';
import ContactSellerForm from '../components/ContactSellerForm.jsx';
import ReviewForm from '../components/ReviewForm.jsx';
import ReviewList from '../components/ReviewList.jsx';

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  const { ids, toggle, message } = useWishlist();
  const { user } = useAuth();

  useEffect(() => {
    async function loadBook() {
      try {
        const data = await apiRequest('/api/books/' + id);
        setBook(data);
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    }

    loadBook();
  }, [id]);

  if (loading) {
    return <p className="loader">Loading...</p>;
  }

  if (!book) {
    return (
      <div className="page center">
        <Alert type="error" message={error} />
        <Link to="/browse">Back to Browse</Link>
      </div>
    );
  }

  const userId = user ? String(user.id || user._id) : null;
  const isOwnBook = userId === String(book.seller._id);

  return (
    <div className="page">
      <Alert type="error" message={message} />

      <BookDetailsView book={book}>
        <WishlistButton saved={ids.includes(book._id)} onToggle={() => toggle(book._id)} />

        <AddToCartButton book={book} />
        <ContactSellerForm bookId={book._id} sellerId={book.seller._id} />
      </BookDetailsView>

      <h3>Seller reviews</h3>
      <ReviewList sellerId={book.seller._id} refreshKey={refreshKey} />

      {user && !isOwnBook && (
        <ReviewForm
          sellerId={book.seller._id}
          onSubmitted={() => setRefreshKey((k) => k + 1)}
        />
      )}
      {!user && (
        <p>
          <Link to="/login">Login</Link> to review this seller.
        </p>
      )}
    </div>
  );
}

export default BookDetails;