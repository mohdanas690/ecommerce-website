import { useState, useEffect } from 'react'
import api from '../../api/axios'
import { useAuth } from '../../context/AuthContext'

export default function AdminUsers() {
  const { user: currentUser } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [toggling, setToggling] = useState(null)

  const load = () => {
    setLoading(true)
    api.get('/users', { params: { limit: 100 } })
      .then(({ data }) => setUsers(data.data))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleToggle = async (id) => {
    setToggling(id)
    try {
      await api.put(`/users/${id}/toggle`)
      load()
    } catch (err) {
      alert(err.response?.data?.message || 'Failed')
    } finally {
      setToggling(null)
    }
  }

  const handleDelete = async (id, name) => {
    if (!confirm(`Permanently delete user "${name}"?`)) return
    try {
      await api.delete(`/users/${id}`)
      load()
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed')
    }
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Users</h1>
        <span style={{ color: '#888', fontSize: 14 }}>{users.length} total</span>
      </div>

      {loading ? <div className="admin-loading">Loading...</div> : (
        <table className="admin-table">
          <thead>
            <tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Joined</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u._id} style={{ opacity: u.isActive ? 1 : 0.5 }}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#ff7043', color: 'white', display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: 14, flexShrink: 0 }}>
                      {u.name?.[0]?.toUpperCase()}
                    </div>
                    {u.name}
                    {u._id === currentUser?._id && <span style={{ fontSize: 10, background: '#eee', padding: '2px 8px', borderRadius: 20 }}>You</span>}
                  </div>
                </td>
                <td style={{ fontSize: 13 }}>{u.email}</td>
                <td>
                  <span style={{ background: u.role === 'admin' ? '#202124' : '#e8f5e9', color: u.role === 'admin' ? 'white' : '#27ae60', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700 }}>
                    {u.role}
                  </span>
                </td>
                <td>
                  <span style={{ color: u.isActive ? '#27ae60' : '#e74c3c', fontWeight: 700, fontSize: 12 }}>
                    {u.isActive ? '● Active' : '● Inactive'}
                  </span>
                </td>
                <td style={{ fontSize: 12, color: '#888' }}>{new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
                <td>
                  {u._id !== currentUser?._id && (
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        className="admin-btn edit"
                        onClick={() => handleToggle(u._id)}
                        disabled={toggling === u._id}
                      >
                        {toggling === u._id ? '...' : u.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                      <button className="admin-btn delete" onClick={() => handleDelete(u._id, u.name)}>Delete</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
