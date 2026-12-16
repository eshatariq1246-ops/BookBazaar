import { useState, useEffect } from 'react';
import { useLocation } from 'react-router';
import { apiRequest } from '../services/api.js';
import OrderCard from '../components/OrderCard.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Alert from '../components/Alert.jsx';
import Loader from '../components/Loader.jsx';
import '../styles/orders.css';

function MyOrders() {
  const [tab, setTab] = useState('buying');
  const [myOrders, setMyOrders] = useState([]);
  const [sellingOrders, setSellingOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const location = useLocation();

  useEffect(() => {
    // checkout ke baad aaya hua success message
    if (location.state && location.state.message) {
      setMessage(location.state.message);
    }

    async function loadOrders() {
      try {
        const mine = await apiRequest('/api/orders/mine');
        const selling = await apiRequest('/api/orders/selling');
        setMyOrders(mine);
        setSellingOrders(selling);
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    }

    loadOrders();
  }, []);

  async function changeStatus(orderId, status) {
    try {
      await apiRequest('/api/orders/' + orderId + '/status', 'PUT', { status });
      setSellingOrders(
        sellingOrders.map((order) =>
          order._id === orderId ? { ...order, status } : order
        )
      );
      setMessage('Order status updated');
      setError('');
    } catch (err) {
      setError(err.message);
      setMessage('');
    }
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="page">
      <h2>Orders</h2>

      <div className="tabs">
        <button
          className={tab === 'buying' ? 'tab-btn active' : 'tab-btn'}
          onClick={() => setTab('buying')}
        >
          My purchases
        </button>
        <button
          className={tab === 'selling' ? 'tab-btn active' : 'tab-btn'}
          onClick={() => setTab('selling')}
        >
          Orders for my books
        </button>
      </div>

      <Alert type="success" message={message} />
      <Alert type="error" message={error} />

      {tab === 'buying' && (
        <>
          {myOrders.length === 0 && (
            <EmptyState message="You have not bought any books yet." linkTo="/browse" linkText="Browse books" />
          )}
          {myOrders.map((order) => (
            <OrderCard key={order._id} order={order} />
          ))}
        </>
      )}

      {tab === 'selling' && (
        <>
          {sellingOrders.length === 0 && (
            <EmptyState message="No one has ordered your books yet." />
          )}
          {sellingOrders.map((order) => (
            <OrderCard
              key={order._id}
              order={order}
              forSeller={true}
              onStatusChange={changeStatus}
            />
          ))}
        </>
      )}
    </div>
  );
}

export default MyOrders;