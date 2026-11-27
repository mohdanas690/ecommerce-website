import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Heart, Star, ArrowRight } from 'lucide-react';
import { getProducts } from '../api/product.api';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/common/Toast';

const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Accessories', 'Books', 'Home', 'Sports'];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();
  const showToast = useToast();

  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const category = searchParams.get('category') || 'All';
  const search = searchParams.get('search') || '';
  const page = Number(searchParams.get('page')) || 1;

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError('');
      try {
        const params = { page, limit: 12 };
        if (category !== 'All') params.category = category;
        if (search) params.search = search;

        const { data } = await getProducts(params);
        setProducts(data.data);
        setPagination(data.pagination);
      } catch {
        setError('Failed to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category, search, page]);

  const setCategory = (cat) => {
    setSearchParams(cat === 'All' ? {} : { category: cat });
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    showToast?.(`${product.name} added to cart!`);
  };

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Our Collection</h1>
        {search && <p className="search-label">Results for "<strong>{search}</strong>"</p>}
      </div>

      <div className="filters">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`filter ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading && (
        <div className="loading-grid">
          {[...Array(8)].map((_, i) => <div key={i} className="product-skeleton" />)}
        </div>
      )}

      {error && <p className="empty-state">{error}</p>}

      {!loading && !error && products.length === 0 && (
        <p className="empty-state">No products found. Try a different search or category.</p>
      )}

      {!loading && products.length > 0 && (
        <>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product._id}>
                <Link to={`/products/${product._id}`}>
                  <div className="product-image" style={{ backgroundColor: product.color }}>
                    <span className="product-emoji">{product.emoji}</span>
                    {product.oldPrice && <span className="discount">SALE</span>}
                    <button className="wishlist" aria-label="Add to wishlist" onClick={(e) => e.preventDefault()}>
                      <Heart size={19} />
                    </button>
                  </div>
                  <div className="product-info">
                    <small>{product.category}</small>
                    <h3>{product.name}</h3>
                    <div className="rating"><Star size={15} fill="currentColor" /> {product.rating.toFixed(1)}</div>
                    <div className="product-bottom">
                      <div>
                        <strong>₹{product.price.toLocaleString('en-IN')}</strong>
                        {product.oldPrice && <del>₹{product.oldPrice.toLocaleString('en-IN')}</del>}
                      </div>
                    </div>
                  </div>
                </Link>
                <button
                  className="add-button"
                  onClick={() => handleAddToCart(product)}
                  disabled={product.stock === 0}
                >
                  {product.stock === 0 ? 'Out of stock' : 'Add to Cart +'}
                </button>
              </article>
            ))}
          </div>

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="pagination">
              {page > 1 && (
                <button onClick={() => setSearchParams({ page: page - 1, ...(category !== 'All' && { category }) })}>
                  ← Prev
                </button>
              )}
              <span>Page {page} of {pagination.pages}</span>
              {page < pagination.pages && (
                <button onClick={() => setSearchParams({ page: page + 1, ...(category !== 'All' && { category }) })}>
                  Next →
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
