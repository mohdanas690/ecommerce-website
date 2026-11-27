import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyOrders } from '../api/order.api';

const STATUS_COLORS = {
  pending: '#f39c12',
  processing: '#3498db',
  shipped: '#9b59b6',
  delivered: '#27ae60',
  cancelled: '#e74c3c',
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getMyOrders()
      .then(({ data }) => setOrders(data.data))
      .catch(() => setError('Failed to load orders.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-screen">Loading orders...</div>;

  return (
    <div className="page-container">
      <h1>My Orders</h1>

      {error && <p className="empty-state">{error}</p>}

      {!error && orders.length === 0 && (
        <div className="empty-cart">
          <p>You haven't placed any orders yet.</p>
          <Link to="/products" className="primary-button">Start Shopping</Link>
        </div>
      )}

      {orders.map((order) => (
        <div className="order-card" key={order._id}>
          <div className="order-header">
            <div>
              <strong>Order #{order._id.slice(-8).toUpperCase()}</strong>
              <small>{new Date(order.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</small>
            </div>
            <span className="status-badge" style={{ backgroundColor: STATUS_COLORS[order.status] }}>
              {order.status}
            </span>
          </div>

          <div className="order-items-preview">
            {order.items.map((item) => (
              <span key={item._id} title={item.name}>{item.emoji}</span>
            ))}
            <span className="items-count">{order.items.length} item{order.items.length > 1 ? 's' : ''}</span>
          </div>

          <div className="order-footer">
            <strong>₹{order.totalAmount.toLocaleString('en-IN')}</strong>
            <Link to={`/orders/${order._id}`} className="view-link">View Details →</Link>
          </div>
        </div>
      ))}
    </div>
  );
}
