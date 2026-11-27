import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page-container empty-cart" style={{ textAlign: 'center', paddingTop: 80 }}>
      <div style={{ fontSize: 80 }}>🤔</div>
      <h1>404 — Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/" className="primary-button" style={{ marginTop: 20, display: 'inline-flex' }}>
        Go Home
      </Link>
    </div>
  );
}
