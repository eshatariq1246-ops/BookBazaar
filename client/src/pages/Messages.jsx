import { useState, useEffect } from 'react';
import { apiRequest } from '../services/api.js';
import MessageItem from '../components/MessageItem.jsx';

function Messages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setError('');
      const data = await apiRequest('/api/messages');
      setMessages(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const markRead = async (id) => {
    try {
      await apiRequest(`/api/messages/${id}/read`, 'PUT');
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="page">
      <h2>Messages</h2>

      {loading && <p className="loader">Loading...</p>}
      {error && <p className="error-box">{error}</p>}
      {!loading && !error && messages.length === 0 && (
        <p className="center">No messages yet.</p>
      )}

      {messages.map((m) => (
        <MessageItem key={m._id} message={m} onMarkRead={markRead} />
      ))}
    </div>
  );
}

export default Messages;