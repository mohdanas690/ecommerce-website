import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, ArrowLeft } from 'lucide-react';
import { getProduct } from '../api/product.api';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/common/Toast';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const showToast = useToast();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    getProduct(id)
      .then(({ data }) => setProduct(data.data))
      .catch(() => setError('Product not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    showToast?.(`${product.name} added to cart!`);
  };

  if (loading) return <div className="loading-screen">Loading...</div>;
  if (error) return <div className="page-container"><p className="empty-state">{error}</p></div>;

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  return (
    <div className="page-container product-detail-page">
      <button className="back-link" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> Back
      </button>

      <div className="product-detail-grid">
        <div className="product-detail-image" style={{ backgroundColor: product.color }}>
          <span style={{ fontSize: 120 }}>{product.emoji}</span>
          {discount && <span className="discount">{discount}% OFF</span>}
        </div>

        <div className="product-detail-info">
          <small className="eyebrow">{product.category}</small>
          <h1>{product.name}</h1>

          <div className="rating" style={{ fontSize: 15, margin: '10px 0' }}>
            <Star size={18} fill="currentColor" />
            <span>{product.rating.toFixed(1)}</span>
            <span style={{ color: '#999' }}>({product.numReviews} reviews)</span>
          </div>

          <div className="price-block">
            <strong className="price">₹{product.price.toLocaleString('en-IN')}</strong>
            {product.oldPrice && (
              <del className="old-price">₹{product.oldPrice.toLocaleString('en-IN')}</del>
            )}
            {discount && <span className="badge-sale">{discount}% off</span>}
          </div>

          <p className="product-description">{product.description}</p>

          <div className="stock-info">
            {product.stock > 0 ? (
              <span className="in-stock">✅ In stock ({product.stock} left)</span>
            ) : (
              <span className="out-of-stock">❌ Out of stock</span>
            )}
          </div>

          {product.stock > 0 && (
            <div className="qty-row">
              <div className="qty-selector">
                <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock, qty + 1))}>+</button>
              </div>
              <button className="primary-button" onClick={handleAddToCart}>
                <ShoppingCart size={18} /> Add to Cart
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
