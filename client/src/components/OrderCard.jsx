import StatusBadge from './StatusBadge.jsx';

export default function OrderCard({ order, forSeller, onStatusChange }) {
  const date = new Date(order.createdAt).toLocaleDateString();

  return (
    <div className="card order-card">
      <div className="order-head">
        <strong>Order #{order._id.slice(-6)}</strong>
        <span>{date}</span>
        <StatusBadge status={order.status} />
      </div>

      {forSeller && order.buyer && (
        <p>Buyer: {order.buyer.name} ({order.buyer.email})</p>
      )}

      <ul>
        {order.items.map((item) => (
          <li key={item.book}>
            {item.title} - Rs. {item.price}
            {item.seller && item.seller.name && ' (seller: ' + item.seller.name + ')'}
          </li>
        ))}
      </ul>

      <p><strong>Total: Rs. {order.total}</strong></p>
      <p>Deliver to: {order.address} | Phone: {order.phone}</p>

      {onStatusChange && (
        <div>
          <label htmlFor={'status-' + order._id}>Update status:</label>
          <select
            id={'status-' + order._id}
            value={order.status}
            onChange={(e) => onStatusChange(order._id, e.target.value)}
          >
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      )}
    </div>
  );
}