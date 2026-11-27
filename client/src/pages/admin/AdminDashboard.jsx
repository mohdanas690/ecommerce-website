import { useState, useEffect } from 'react'
import api from '../../api/axios'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [productStats, setProductStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get('/orders/stats'),
      api.get('/products/stats'),
    ])
      .then(([ordersRes, productsRes]) => {
        setStats(ordersRes.data.data)
        setProductStats(productsRes.data.data)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="admin-loading">Loading dashboard...</div>

  const statusColors = {
    pending: '#f39c12', processing: '#3498db',
    shipped: '#9b59b6', delivered: '#27ae60', cancelled: '#e74c3c',
  }

  return (
    <div className="admin-page">
      <h1>Dashboard</h1>

      {/* Summary cards */}
      <div className="admin-cards">
        <div className="admin-card orange">
          <span>Total Revenue</span>
          <strong>₹{stats?.totalRevenue?.toLocaleString('en-IN') || 0}</strong>
        </div>
        <div className="admin-card blue">
          <span>Total Products</span>
          <strong>{productStats?.totalProducts || 0}</strong>
        </div>
        <div className="admin-card red">
          <span>Low Stock</span>
          <strong>{productStats?.lowStock || 0}</strong>
        </div>
        <div className="admin-card green">
          <span>Orders</span>
          <strong>{stats?.byStatus?.reduce((a, b) => a + b.count, 0) || 0}</strong>
        </div>
      </div>

      {/* Orders by status */}
      <div className="admin-section">
        <h2>Orders by Status</h2>
        <div className="admin-cards">
          {stats?.byStatus?.map((s) => (
            <div className="admin-card" key={s._id} style={{ borderTop: `4px solid ${statusColors[s._id] || '#ccc'}` }}>
              <span style={{ textTransform: 'capitalize' }}>{s._id}</span>
              <strong>{s.count}</strong>
              <small>₹{s.revenue?.toLocaleString('en-IN')}</small>
            </div>
          ))}
        </div>
      </div>

      {/* Products by category */}
      <div className="admin-section">
        <h2>Products by Category</h2>
        <table className="admin-table">
          <thead>
            <tr><th>Category</th><th>Count</th><th>Avg Price</th></tr>
          </thead>
          <tbody>
            {productStats?.byCategory?.map((c) => (
              <tr key={c._id}>
                <td>{c._id}</td>
                <td>{c.count}</td>
                <td>₹{Math.round(c.avgPrice).toLocaleString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
