import { useState, useEffect } from 'react'
import api from '../../api/axios'

const STATUS_COLORS = { pending: '#f39c12', processing: '#3498db', shipped: '#9b59b6', delivered: '#27ae60', cancelled: '#e74c3c' }
const ALL_STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState('')
  const [updating, setUpdating] = useState(null)

  const load = () => {
    setLoading(true)
    const params = filterStatus ? { status: filterStatus, limit: 50 } : { limit: 50 }
    api.get('/orders', { params })
      .then(({ data }) => setOrders(data.data))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [filterStatus])

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdating(orderId)
    try {
      await api.put(`/orders/${orderId}/status`, { status: newStatus })
      load()
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed')
    } finally {
      setUpdating(null)
    }
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Orders</h1>
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          style={{ padding: '10px 16px', border: '1.5px solid #ddd', borderRadius: 8, font: 'inherit', cursor: 'pointer' }}
        >
          <option value="">All Statuses</option>
          {ALL_STATUSES.map(s => <option key={s} value={s} style={{ textTransform: 'capitalize' }}>{s}</option>)}
        </select>
      </div>

      {loading ? <div className="admin-loading">Loading...</div> : (
        <table className="admin-table">
          <thead>
            <tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th></tr>
          </thead>
          <tbody>
            {orders.length === 0 && (
              <tr><td colSpan={6} style={{ textAlign: 'center', color: '#888', padding: 30 }}>No orders found</td></tr>
            )}
            {orders.map(o => (
              <tr key={o._id}>
                <td style={{ fontFamily: 'monospace', fontSize: 13 }}>#{o._id.slice(-8).toUpperCase()}</td>
                <td>
                  <strong>{o.user?.name || 'Unknown'}</strong>
                  <small style={{ display: 'block', color: '#888', fontSize: 11 }}>{o.user?.email}</small>
                </td>
                <td>{o.items?.length} item{o.items?.length !== 1 ? 's' : ''}</td>
                <td>₹{o.totalAmount?.toLocaleString('en-IN')}</td>
                <td>
                  {updating === o._id ? (
                    <span style={{ color: '#888', fontSize: 12 }}>Updating...</span>
                  ) : (
                    <select
                      value={o.status}
                      onChange={e => handleStatusChange(o._id, e.target.value)}
                      style={{
                        background: STATUS_COLORS[o.status],
                        color: 'white',
                        border: 'none',
                        padding: '5px 10px',
                        borderRadius: 20,
                        fontWeight: 700,
                        fontSize: 11,
                        cursor: 'pointer',
                        textTransform: 'capitalize',
                      }}
                    >
                      {ALL_STATUSES.map(s => (
                        <option key={s} value={s} style={{ background: 'white', color: '#333' }}>{s}</option>
                      ))}
                    </select>
                  )}
                </td>
                <td style={{ fontSize: 12, color: '#888' }}>
                  {new Date(o.createdAt).toLocaleDateString('en-IN')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
