import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { apiRequest } from '../services/api.js';
import useWishlist from '../hooks/useWishlist.js';
import BookCard from '../components/BookCard.jsx';
import Alert from '../components/Alert.jsx';
import '../styles/browse.css';

function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { ids, toggle } = useWishlist();

  useEffect(() => {
    async function loadBooks() {
      try {
        const data = await apiRequest('/api/books?sort=newest');
        setBooks(data.slice(0, 4)); // sirf pehli 4 books
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    }

    loadBooks();
  }, []);

  return (
    <div className="page">
      <div className="hero">
        <h1>Buy and sell second-hand books</h1>
        <p>Affordable textbooks and study material for university students.</p>
        <Link className="btn" to="/browse">Browse all books</Link>
      </div>

      <h2>Latest books</h2>

      <Alert type="error" message={error} />
      {loading && <p className="loader">Loading...</p>}

      {!loading && books.length === 0 && !error && (
        <p className="empty-state">No books yet. Be the first to list one!</p>
      )}

      <div className="grid">
        {books.map((book) => (
          <BookCard
            key={book._id}
            book={book}
            saved={ids.includes(book._id)}
            onToggle={() => toggle(book._id)}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;