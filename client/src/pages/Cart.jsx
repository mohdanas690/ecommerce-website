import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) {
      navigate('/login', { state: { from: '/checkout' } });
    } else {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="page-container empty-cart">
        <ShoppingBag size={64} className="empty-cart-icon" />
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/products" className="primary-button">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="page-container cart-page">
      <h1>Shopping Cart <span>({cartItems.length} items)</span></h1>

      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={item._id}>
              <div className="cart-item-image" style={{ backgroundColor: item.color }}>
                <span style={{ fontSize: 42 }}>{item.emoji}</span>
              </div>
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <small>{item.category}</small>
                <strong>₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong>
              </div>
              <div className="cart-item-actions">
                <div className="qty-selector">
                  <button onClick={() => updateQuantity(item._id, item.quantity - 1)}><Minus size={14} /></button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, item.quantity + 1)}><Plus size={14} /></button>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item._id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row"><span>Subtotal</span><strong>₹{cartTotal.toLocaleString('en-IN')}</strong></div>
          <div className="summary-row"><span>Shipping</span><strong>{cartTotal >= 999 ? 'FREE' : '₹49'}</strong></div>
          <hr />
          <div className="summary-row total">
            <span>Total</span>
            <strong>₹{(cartTotal >= 999 ? cartTotal : cartTotal + 49).toLocaleString('en-IN')}</strong>
          </div>
          {cartTotal < 999 && <small className="free-ship-hint">Add ₹{(999 - cartTotal).toLocaleString('en-IN')} more for free shipping!</small>}
          <button className="primary-button full-width" onClick={handleCheckout}>
            Proceed to Checkout
          </button>
          <button className="clear-cart" onClick={clearCart}>Clear Cart</button>
        </div>
      </div>
    </div>
  );
}
