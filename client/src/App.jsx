import { Routes, Route } from 'react-router-dom'
import { Truck, ShieldCheck, Headphones, ArrowRight, Star, Heart } from 'lucide-react'
import Navbar from './components/layout/Navbar'
import ProtectedRoute from './components/common/ProtectedRoute'
import Toast from './components/common/Toast'
import Login from './pages/Login'
import Register from './pages/Register'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Orders from './pages/Orders'
import OrderDetail from './pages/OrderDetail'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'
import AdminLayout from './pages/admin/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProducts from './pages/admin/AdminProducts'
import AdminOrders from './pages/admin/AdminOrders'
import AdminUsers from './pages/admin/AdminUsers'
import { useCart } from './context/CartContext'
import { useNavigate } from 'react-router-dom'
import './App.css'

// ---- Homepage ----
function HomePage() {
  const { addToCart } = useCart()
  const navigate = useNavigate()

  const featuredProducts = [
    { _id: 'hp1', name: 'Premium Headphones', category: 'Electronics', price: 2499, oldPrice: 3999, rating: 4.8, emoji: '🎧', color: '#e8eaff' },
    { _id: 'hp2', name: 'Classic Sneakers', category: 'Fashion', price: 1899, oldPrice: 2999, rating: 4.6, emoji: '👟', color: '#fce9df' },
    { _id: 'hp3', name: 'Smart Watch', category: 'Electronics', price: 3299, oldPrice: 4999, rating: 4.9, emoji: '⌚', color: '#e5f2ec' },
    { _id: 'hp4', name: 'Travel Backpack', category: 'Accessories', price: 1299, oldPrice: 1999, rating: 4.5, emoji: '🎒', color: '#f8edda' },
  ]

  return (
    <main>
      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">NEW SEASON COLLECTION</span>
          <h1>Discover Your<br />Style. <span>Shop Smarter.</span></h1>
          <p>Find the products you love at prices you'll love even more. Explore our latest collection today.</p>
          <button className="primary-button" onClick={() => navigate('/products')}>
            Explore Collection <ArrowRight size={18} />
          </button>
          <div className="hero-stats">
            <div><strong>10K+</strong><small>Happy Customers</small></div>
            <div><strong>500+</strong><small>Products</small></div>
            <div><strong>4.9/5</strong><small>Customer Rating</small></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-circle">
            <span className="hero-emoji">🛍️</span>
          </div>
          <div className="floating-card">✨ Great deals every day!</div>
        </div>
      </section>

      {/* Benefits */}
      <section className="benefits">
        <div><Truck /><span><strong>Free Shipping</strong><small>On orders above ₹999</small></span></div>
        <div><ShieldCheck /><span><strong>Secure Payment</strong><small>100% secure checkout</small></span></div>
        <div><Headphones /><span><strong>24/7 Support</strong><small>Here to help you</small></span></div>
      </section>

      {/* Categories */}
      <section className="categories-section" id="categories">
        <div className="section-heading">
          <div><span className="eyebrow">SHOP BY CATEGORY</span><h2>Explore Categories</h2></div>
        </div>
        <div className="category-grid">
          {[['Electronics', '💻'], ['Fashion', '👕'], ['Accessories', '🎒'], ['Sports', '🏃'], ['Books', '📚'], ['Home', '🏠']].map(([name, emoji]) => (
            <button
              className="category-card"
              key={name}
              onClick={() => navigate(`/products?category=${name}`)}
            >
              <span>{emoji}</span><strong>{name}</strong><ArrowRight size={18} />
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="products-section" id="products">
        <div className="section-heading">
          <div><span className="eyebrow">OUR COLLECTION</span><h2>Featured Products</h2></div>
          <button className="view-all" onClick={() => navigate('/products')}>View All <ArrowRight size={17} /></button>
        </div>

        <div className="product-grid">
          {featuredProducts.map((product) => (
            <article className="product-card" key={product._id}>
              <div
                className="product-image"
                style={{ backgroundColor: product.color, cursor: 'pointer' }}
                onClick={() => navigate('/products')}
              >
                <span className="product-emoji">{product.emoji}</span>
                <span className="discount">SALE</span>
                <button className="wishlist" aria-label="Add to wishlist"><Heart size={19} /></button>
              </div>
              <div className="product-info">
                <small>{product.category}</small>
                <h3>{product.name}</h3>
                <div className="rating"><Star size={15} fill="currentColor" /> {product.rating}</div>
                <div className="product-bottom">
                  <div>
                    <strong>₹{product.price.toLocaleString('en-IN')}</strong>
                    <del>₹{product.oldPrice.toLocaleString('en-IN')}</del>
                  </div>
                </div>
              </div>
              <button className="add-button" onClick={() => { addToCart(product); alert(`${product.name} added to cart!`) }}>
                Add +
              </button>
            </article>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <button className="primary-button" onClick={() => navigate('/products')}>
            View All Products <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </main>
  )
}

// ---- App shell with layout ----
export default function App() {
  return (
    <div className="app">
      <div className="topbar">
        Free shipping on orders above ₹999 | ShopEase – Your Everyday Shopping Destination
      </div>
      <Navbar />
      <Toast />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />

        {/* Protected routes — require login */}
        <Route element={<ProtectedRoute />}>
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/:id" element={<OrderDetail />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* Admin routes */}
        <Route element={<ProtectedRoute role="admin" />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>

      <footer id="footer">
        <a href="/" className="logo">Shop<span>Ease.</span></a>
        <p>Your everyday shopping destination. Quality products, amazing prices.</p>
        <small>© 2026 ShopEase. All rights reserved.</small>
      </footer>
    </div>
  )
}
