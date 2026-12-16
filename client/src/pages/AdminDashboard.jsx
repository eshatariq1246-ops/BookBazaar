import { useState, useEffect } from 'react';
import { apiRequest } from '../services/api.js';
import AdminTabs from '../components/AdminTabs.jsx';

const TABS = ['Users', 'Listings', 'Orders', 'Stats'];

function AdminDashboard() {
  const [tab, setTab] = useState('Users');
  const [data, setData] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setLoading(true);
      setError('');
      if (tab === 'Users') setData(await apiRequest('/api/admin/users'));
      if (tab === 'Listings') setData(await apiRequest('/api/admin/books'));
      if (tab === 'Orders') setData(await apiRequest('/api/admin/orders'));
      if (tab === 'Stats') setStats(await apiRequest('/api/admin/stats'));
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  useEffect(() => {
  setData([]);
  setLoading(true);
  load();
}, [tab]);

  const removeItem = async (path) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await apiRequest(path, 'DELETE');
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const approve = async (id) => {
    try {
      await apiRequest(`/api/admin/books/${id}/approve`, 'PUT');
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="page">
      <h2>Admin Dashboard</h2>
      <AdminTabs tabs={TABS} active={tab} onChange={setTab} />

      {error && <p className="error">{error}</p>}
      {loading && <p className="loader">Loading...</p>}

      {!loading && tab === 'Stats' && stats && (
        <div className="grid">
          <div className="card"><h3>{stats.users}</h3><p>Users</p></div>
          <div className="card"><h3>{stats.books}</h3><p>Books</p></div>
          <div className="card"><h3>{stats.orders}</h3><p>Orders</p></div>
          <div className="card"><h3>Rs. {stats.revenue}</h3><p>Revenue</p></div>
        </div>
      )}

      {!loading && tab !== 'Stats' && data.length === 0 && <p>Nothing here yet.</p>}

      {!loading && tab === 'Users' &&
        data.map((u) => (
          <div className="card" key={u._id}>
            <strong>{u.name}</strong> ({u.role})
            <p>{u.email}</p>
            <button className="btn-danger" onClick={() => removeItem(`/api/admin/users/${u._id}`)}>
              Delete
            </button>
          </div>
        ))}

      {!loading && tab === 'Listings' &&
        data.map((b) => (
          <div className="card" key={b._id}>
            <strong>{b.title}</strong> - Rs. {b.price}
            <p>Seller: {b.seller?.name} | {b.approved ? 'Approved' : 'Pending'}</p>
            {!b.approved && (
              <button className="btn" onClick={() => approve(b._id)}>Approve</button>
            )}{' '}
            <button className="btn-danger" onClick={() => removeItem(`/api/admin/books/${b._id}`)}>
              Remove
            </button>
          </div>
        ))}

      {!loading && tab === 'Orders' &&
        data.map((o) => (
          <div className="card" key={o._id}>
            <strong>Buyer: {o.buyer?.name}</strong>
            <p>Items: {o.items?.length || 0} | Total: Rs. {o.total}</p>
            <p>Status: {o.status}</p>
          </div>
        ))}
    </div>
  );
}

export default AdminDashboard;