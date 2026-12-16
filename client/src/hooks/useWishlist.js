import { useState, useEffect } from 'react';
import { apiRequest } from '../services/api.js';
import useAuth from './useAuth.js';

export default function useWishlist() {
  const { user } = useAuth();
  const [ids, setIds] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!user) {
      setIds([]);
      return;
    }

    async function loadWishlist() {
      try {
        const items = await apiRequest('/api/wishlist');
        setIds(items.map((item) => item.book._id));
      } catch (err) {
        setMessage(err.message);
      }
    }

    loadWishlist();
  }, [user]);

  async function toggle(bookId) {
    setMessage('');
    try {
      if (ids.includes(bookId)) {
        await apiRequest('/api/wishlist/' + bookId, 'DELETE');
        setIds(ids.filter((id) => id !== bookId));
      } else {
        await apiRequest('/api/wishlist', 'POST', { bookId });
        setIds([...ids, bookId]);
      }
    } catch (err) {
      setMessage(err.message);
    }
  }

  return { ids, toggle, message };
}