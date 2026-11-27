import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { createOrder } from '../api/order.api';
import { useToast } from '../components/common/Toast';

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const showToast = useToast();

  const [form, setForm] = useState({
    fullName: '',
    address: '',
    city: '',
    postalCode: '',
    phone: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const shippingCost = cartTotal >= 999 ? 0 : 49;
  const finalTotal = cartTotal + shippingCost;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const orderData = {
        items: cartItems.map((item) => ({ product: item._id, quantity: item.quantity })),
        shippingAddress: form,
        paymentMethod,
      };
      const { data } = await createOrder(orderData);
      clearCart();
      showToast?.('Order placed successfully! 🎉');
      navigate(`/orders/${data.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="page-container checkout-page">
      <h1>Checkout</h1>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="checkout-layout">
        <form onSubmit={handleSubmit} className="checkout-form">
          <h2>Shipping Details</h2>

          {[
            { name: 'fullName', label: 'Full Name', placeholder: 'John Doe' },
            { name: 'address', label: 'Address', placeholder: '123 Main Street' },
            { name: 'city', label: 'City', placeholder: 'Mumbai' },
            { name: 'postalCode', label: 'Postal Code', placeholder: '400001' },
            { name: 'phone', label: 'Phone Number', placeholder: '9876543210' },
          ].map(({ name, label, placeholder }) => (
            <div className="form-group" key={name}>
              <label>{label}</label>
              <input
                name={name}
                value={form[name]}
                onChange={handleChange}
                placeholder={placeholder}
                required
              />
            </div>
          ))}

          <h2>Payment Method</h2>
          <div className="payment-options">
            <label className={`payment-option ${paymentMethod === 'cod' ? 'active' : ''}`}>
              <input
                type="radio"
                value="cod"
                checked={paymentMethod === 'cod'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              💵 Cash on Delivery
            </label>
            <label className={`payment-option ${paymentMethod === 'online' ? 'active' : ''}`}>
              <input
                type="radio"
                value="online"
                checked={paymentMethod === 'online'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              💳 Online Payment
            </label>
          </div>

          <button type="submit" className="primary-button full-width" disabled={loading}>
            {loading ? 'Placing Order...' : `Place Order — ₹${finalTotal.toLocaleString('en-IN')}`}
          </button>
        </form>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          {cartItems.map((item) => (
            <div className="summary-item" key={item._id}>
              <span>{item.emoji} {item.name} ×{item.quantity}</span>
              <strong>₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong>
            </div>
          ))}
          <hr />
          <div className="summary-row"><span>Subtotal</span><strong>₹{cartTotal.toLocaleString('en-IN')}</strong></div>
          <div className="summary-row"><span>Shipping</span><strong>{shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}</strong></div>
          <hr />
          <div className="summary-row total"><span>Total</span><strong>₹{finalTotal.toLocaleString('en-IN')}</strong></div>
        </div>
      </div>
    </div>
  );
}
