import { useState } from 'react';
import { Link } from 'react-router';
import useAuth from '../hooks/useAuth.js';
import { apiRequest } from '../services/api.js';

function ContactSellerForm({ bookId, sellerId }) {
  const { user } = useAuth();
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  if (!user) {
    return (
      <p>
        Please <Link to="/login">login</Link> to contact the seller.
      </p>
    );
  }

  if (String(user.id) === String(sellerId)) {
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (text.trim().length < 5) {
      setError('Message must be at least 5 characters');
      return;
    }

    setLoading(true);
    try {
      await apiRequest('/api/messages', 'POST', { bookId, text });
      setSuccess('Message sent to the seller!');
      setText('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Contact seller</h3>

      {error && <p className="error-box">{error}</p>}
      {success && <p className="success-box">{success}</p>}

      <textarea
        rows="4"
        placeholder="Write your message, e.g. Is this book still available?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button className="btn" type="submit" disabled={loading}>
        {loading ? 'Sending...' : 'Send message'}
      </button>
    </form>
  );
}

export default ContactSellerForm;