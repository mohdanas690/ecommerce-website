import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getOrder, cancelOrder } from '../api/order.api';
import { useToast } from '../components/common/Toast';

const STATUS_STEPS = ['pending', 'processing', 'shipped', 'delivered'];
const STATUS_COLORS = { pending: '#f39c12', processing: '#3498db', shipped: '#9b59b6', delivered: '#27ae60', cancelled: '#e74c3c' };

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const showToast = useToast();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    getOrder(id)
      .then(({ data }) => setOrder(data.data))
      .catch(() => navigate('/orders'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleCancel = async () => {
    if (!confirm('Cancel this order?')) return;
    setCancelling(true);
    try {
      const { data } = await cancelOrder(id);
      setOrder(data.data);
      showToast?.('Order cancelled');
    } catch (err) {
      showToast?.(err.response?.data?.message || 'Failed to cancel', 'error');
    } finally {
      setCancelling(false);
    }
  };

  if (loading) return <div className="loading-screen">Loading...</div>;
  if (!order) return null;

  const stepIndex = STATUS_STEPS.indexOf(order.status);

  return (
    <div className="page-container order-detail-page">
      <button className="back-link" onClick={() => navigate('/orders')}>
        <ArrowLeft size={18} /> Back to Orders
      </button>

      <div className="order-detail-header">
        <div>
          <h1>Order #{order._id.slice(-8).toUpperCase()}</h1>
          <small>Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</small>
        </div>
        <span className="status-badge large" style={{ backgroundColor: STATUS_COLORS[order.status] }}>
          {order.status}
        </span>
      </div>

      {/* Progress tracker */}
      {order.status !== 'cancelled' && (
        <div className="order-progress">
          {STATUS_STEPS.map((step, i) => (
            <div key={step} className={`progress-step ${i <= stepIndex ? 'done' : ''}`}>
              <div className="progress-dot" />
              <span>{step}</span>
            </div>
          ))}
        </div>
      )}

      <div className="order-detail-grid">
        <div>
          <h2>Items</h2>
          {order.items.map((item) => (
            <div className="order-item-row" key={item._id}>
              <span style={{ fontSize: 32 }}>{item.emoji}</span>
              <div>
                <strong>{item.name}</strong>
                <small>Qty: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}</small>
              </div>
              <strong>₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong>
            </div>
          ))}
        </div>

        <div>
          <h2>Shipping Address</h2>
          <div className="address-block">
            <p>{order.shippingAddress.fullName}</p>
            <p>{order.shippingAddress.address}</p>
            <p>{order.shippingAddress.city} — {order.shippingAddress.postalCode}</p>
            <p>📞 {order.shippingAddress.phone}</p>
          </div>

          <h2 style={{ marginTop: 24 }}>Payment</h2>
          <p>{order.paymentMethod === 'cod' ? '💵 Cash on Delivery' : '💳 Online Payment'}</p>

          <div className="order-total-block">
            <div className="summary-row total">
              <span>Total Paid</span>
              <strong>₹{order.totalAmount.toLocaleString('en-IN')}</strong>
            </div>
          </div>

          {!['shipped', 'delivered', 'cancelled'].includes(order.status) && (
            <button className="cancel-btn" onClick={handleCancel} disabled={cancelling}>
              {cancelling ? 'Cancelling...' : 'Cancel Order'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
