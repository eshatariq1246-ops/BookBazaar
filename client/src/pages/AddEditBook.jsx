import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { apiRequest } from '../services/api.js';
import BookForm from '../components/BookForm.jsx';
import Loader from '../components/Loader.jsx';
import '../styles/listings.css';

function AddEditBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [initial, setInitial] = useState(null);
  const [loading, setLoading] = useState(Boolean(id));
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (!id) return;

    async function loadBook() {
      try {
        const books = await apiRequest('/api/books/mine');
        const found = books.find((b) => b._id === id);
        if (found) {
          setInitial(found);
        } else {
          setServerError('Book not found');
        }
      } catch (err) {
        setServerError(err.message);
      }
      setLoading(false);
    }

    loadBook();
  }, [id]);

  async function handleSave(data) {
    setServerError('');
    setSubmitting(true);

    try {
      if (id) {
        await apiRequest('/api/books/' + id, 'PUT', data);
        navigate('/my-listings', { state: { message: 'Book updated successfully' } });
      } else {
        await apiRequest('/api/books', 'POST', data);
        navigate('/my-listings', { state: { message: 'Book added successfully' } });
      }
    } catch (err) {
      setServerError(err.message);
    }

    setSubmitting(false);
  }

  if (loading) {
    return <Loader />;
  }

  if (id && !initial) {
    return (
      <div className="page center">
        <p className="error-box">{serverError}</p>
        <Link to="/my-listings">Back to My Listings</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h2 className="center">{id ? 'Edit Book' : 'Add a Book'}</h2>
      <BookForm
        initial={initial}
        onSubmit={handleSave}
        submitting={submitting}
        serverError={serverError}
        buttonText={id ? 'Update Book' : 'Add Book'}
      />
    </div>
  );
}

export default AddEditBook;