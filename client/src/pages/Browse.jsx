import { useState, useEffect } from 'react';
import { apiRequest } from '../services/api.js';
import useWishlist from '../hooks/useWishlist.js';
import SearchBar from '../components/SearchBar.jsx';
import FilterPanel from '../components/FilterPanel.jsx';
import BookCard from '../components/BookCard.jsx';
import Alert from '../components/Alert.jsx';
import '../styles/browse.css';

function Browse() {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    subject: '',
    condition: '',
    minPrice: '',
    maxPrice: '',
    sort: 'newest',
  });
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { ids, toggle, message } = useWishlist();

  useEffect(() => {
    async function loadBooks() {
      setLoading(true);

      const params = new URLSearchParams();
      if (search) params.append('search', search);
      Object.keys(filters).forEach((key) => {
        if (filters[key]) params.append(key, filters[key]);
      });

      try {
        const data = await apiRequest('/api/books?' + params.toString());
        setBooks(data);
        setError('');
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    }

    loadBooks();
  }, [search, filters]);

  return (
    <div className="page">
      <h2>Browse Books</h2>

      <SearchBar value={search} onChange={setSearch} />
      <FilterPanel filters={filters} onChange={setFilters} />

      <Alert type="error" message={error || message} />

      {loading && <p className="loader">Loading...</p>}

      {!loading && books.length === 0 && !error && (
        <p className="empty-state">No books found. Try a different search.</p>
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

export default Browse;