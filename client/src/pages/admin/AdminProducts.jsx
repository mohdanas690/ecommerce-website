import { useState, useEffect } from 'react'
import { getProducts, createProduct, updateProduct, deleteProduct } from '../../api/product.api'

const EMPTY = { name: '', category: 'Electronics', price: '', oldPrice: '', stock: '', emoji: '🛍️', color: '#f5f5f5', description: '' }
const CATEGORIES = ['Electronics', 'Fashion', 'Accessories', 'Books', 'Home', 'Sports']

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const load = () => {
    setLoading(true)
    getProducts({ limit: 100 })
      .then(({ data }) => setProducts(data.data))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const openCreate = () => { setEditing(null); setForm(EMPTY); setError(''); setShowForm(true) }
  const openEdit = (p) => {
    setEditing(p._id)
    setForm({ name: p.name, category: p.category, price: p.price, oldPrice: p.oldPrice || '', stock: p.stock, emoji: p.emoji, color: p.color, description: p.description || '' })
    setError('')
    setShowForm(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      if (editing) {
        await updateProduct(editing, form)
      } else {
        await createProduct(form)
      }
      setShowForm(false)
      load()
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id, name) => {
    if (!confirm(`Remove "${name}"?`)) return
    await deleteProduct(id)
    load()
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Products</h1>
        <button className="primary-button" onClick={openCreate}>+ Add Product</button>
      </div>

      {/* Modal form */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>{editing ? 'Edit Product' : 'Add Product'}</h2>
            {error && <div className="alert alert-error">{error}</div>}
            <form onSubmit={handleSave} className="auth-form">
              <div className="form-row-2">
                <div className="form-group">
                  <label>Name</label>
                  <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={{ padding: '11px 14px', border: '1.5px solid #e0e0e0', borderRadius: 8, font: 'inherit' }}>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-row-2">
                <div className="form-group">
                  <label>Price (₹)</label>
                  <input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required min="0" />
                </div>
                <div className="form-group">
                  <label>Old Price (₹)</label>
                  <input type="number" value={form.oldPrice} onChange={e => setForm({ ...form, oldPrice: e.target.value })} min="0" />
                </div>
              </div>
              <div className="form-row-2">
                <div className="form-group">
                  <label>Stock</label>
                  <input type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} required min="0" />
                </div>
                <div className="form-group">
                  <label>Emoji</label>
                  <input value={form.emoji} onChange={e => setForm({ ...form, emoji: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} style={{ padding: '11px 14px', border: '1.5px solid #e0e0e0', borderRadius: 8, font: 'inherit', resize: 'vertical' }} />
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button type="submit" className="primary-button" disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
                <button type="button" onClick={() => setShowForm(false)} style={{ padding: '15px 23px', border: '1.5px solid #ddd', borderRadius: 5, background: 'white', fontWeight: 700, cursor: 'pointer' }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {loading ? <div className="admin-loading">Loading...</div> : (
        <table className="admin-table">
          <thead>
            <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p._id}>
                <td><span style={{ marginRight: 8 }}>{p.emoji}</span>{p.name}</td>
                <td>{p.category}</td>
                <td>₹{p.price.toLocaleString('en-IN')}</td>
                <td>
                  <span style={{ color: p.stock < 5 ? '#e74c3c' : '#27ae60', fontWeight: 700 }}>{p.stock}</span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="admin-btn edit" onClick={() => openEdit(p)}>Edit</button>
                    <button className="admin-btn delete" onClick={() => handleDelete(p._id, p.name)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
