import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { apiRequest } from '../services/api.js';
import ListingRow from '../components/ListingRow.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import Loader from '../components/Loader.jsx';
import '../styles/listings.css';

function MyListings() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [bookToDelete, setBookToDelete] = useState(null);

  const location = useLocation();

  useEffect(() => {
    // success message coming from the add/edit pages
    if (location.state && location.state.message) {
      setMessage(location.state.message);
    }

    async function loadBooks() {
      try {
        const data = await apiRequest('/api/books/mine');
        setBooks(data);
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    }

    loadBooks();
  }, []);

  async function confirmDelete() {
    try {
      await apiRequest('/api/books/' + bookToDelete._id, 'DELETE');
      setBooks(books.filter((b) => b._id !== bookToDelete._id));
      setMessage('Book deleted successfully');
      setError('');
    } catch (err) {
      setError(err.message);
    }
    setBookToDelete(null);
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="page">
      <div className="listings-header">
        <h2>My Listings</h2>
        <Link className="btn" to="/books/add">
          + Add Book
        </Link>
      </div>

      {message && <p className="success-box">{message}</p>}
      {error && <p className="error-box">{error}</p>}

      {books.length === 0 && !error && (
        <p className="empty-state">No books listed yet. Add your first book!</p>
      )}

      {books.map((book) => (
        <ListingRow key={book._id} book={book} onDelete={setBookToDelete} />
      ))}

      {bookToDelete && (
        <ConfirmDialog
          message={'Are you sure you want to delete "' + bookToDelete.title + '"?'}
          onConfirm={confirmDelete}
          onCancel={() => setBookToDelete(null)}
        />
      )}
    </div>
  );
}

export default MyListings;