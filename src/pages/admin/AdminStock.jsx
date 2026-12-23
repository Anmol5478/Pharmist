import { useState } from 'react'
import { usePharmacy } from '../../context/PharmacyContext'
import './AdminPages.css'

const emptyItem = {
  brandName: '',
  genericName: '',
  manufacturer: '',
  pack: '',
  strength: '',
  batchNo: '',
  expiry: '',
  quantity: 0,
  mrp: 0,
  ptr: 0,
  ptc: 0,
}

export default function AdminStock() {
  const { data, addStockItem, editStockItem, deleteStockItem, updateStock } =
    usePharmacy()
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyItem)
  const [showForm, setShowForm] = useState(false)

  const openAdd = () => {
    setEditing(null)
    setForm(emptyItem)
    setShowForm(true)
  }

  const openEdit = (item) => {
    setEditing(item.id)
    setForm({ ...item })
    setShowForm(true)
  }

  const handleChange = (e) => {
    const { name, value, type } = e.target
    setForm((f) => ({
      ...f,
      [name]: type === 'number' ? (value === '' ? '' : Number(value)) : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = {
      ...form,
      quantity: Number(form.quantity) || 0,
      mrp: Number(form.mrp) || 0,
      ptr: Number(form.ptr) || 0,
      ptc: Number(form.ptc) || 0,
    }
    if (editing) {
      editStockItem(editing, payload)
    } else {
      addStockItem(payload)
    }
    setShowForm(false)
    setEditing(null)
    setForm(emptyItem)
  }

  const handleDelete = (id) => {
    if (window.confirm('Delete this medicine from stock list?')) {
      deleteStockItem(id)
    }
  }

  const markWeeklyUpdate = () => {
    updateStock([...data.stock])
    alert('Stock timestamp updated to today (weekly update recorded).')
  }

  return (
    <div>
      <div className="admin-page-header">
        <h1>Medicine Stock</h1>
        <p>
          Manage stock list · Public site shows weekly update date:{' '}
          {data.pharmacy.lastUpdated}
        </p>
      </div>

      <div className="stock-admin-actions">
        <button className="btn btn-primary" onClick={openAdd}>
          + Add Medicine
        </button>
        <button className="btn btn-outline" onClick={markWeeklyUpdate}>
          Mark Weekly Update
        </button>
      </div>

      {showForm && (
        <form className="card form-card" onSubmit={handleSubmit}>
          <h3>{editing ? 'Edit Medicine' : 'Add Medicine'}</h3>
          <div className="grid-2">
            <div className="form-group">
              <label>Brand Name *</label>
              <input
                name="brandName"
                value={form.brandName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Generic / Salt Name *</label>
              <input
                name="genericName"
                value={form.genericName}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>Manufacturer</label>
              <input
                name="manufacturer"
                value={form.manufacturer}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Pack</label>
              <input
                name="pack"
                value={form.pack}
                onChange={handleChange}
                placeholder="e.g. 10 tablets"
              />
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>Strength</label>
              <input
                name="strength"
                value={form.strength}
                onChange={handleChange}
                placeholder="e.g. 500 mg"
              />
            </div>
            <div className="form-group">
              <label>Batch No.</label>
              <input name="batchNo" value={form.batchNo} onChange={handleChange} />
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>Expiry (YYYY-MM)</label>
              <input name="expiry" value={form.expiry} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Quantity *</label>
              <input
                name="quantity"
                type="number"
                min="0"
                value={form.quantity}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>MRP (₹)</label>
              <input
                name="mrp"
                type="number"
                step="0.01"
                min="0"
                value={form.mrp}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>PTR – Price to Retail (₹)</label>
              <input
                name="ptr"
                type="number"
                step="0.01"
                min="0"
                value={form.ptr}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="form-group" style={{ maxWidth: '50%' }}>
            <label>PTC – Price to Consumer (₹)</label>
            <input
              name="ptc"
              type="number"
              step="0.01"
              min="0"
              value={form.ptc}
              onChange={handleChange}
            />
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button type="submit" className="btn btn-primary">
              {editing ? 'Update' : 'Add'} Medicine
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setShowForm(false)
                setEditing(null)
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Brand</th>
              <th>Generic</th>
              <th>Manufacturer</th>
              <th>Qty</th>
              <th>MRP</th>
              <th>PTR</th>
              <th>PTC</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.stock.map((item) => (
              <tr key={item.id}>
                <td>
                  <strong>{item.brandName}</strong>
                </td>
                <td>{item.genericName}</td>
                <td>{item.manufacturer}</td>
                <td>{item.quantity}</td>
                <td>{Number(item.mrp).toFixed(2)}</td>
                <td>{Number(item.ptr).toFixed(2)}</td>
                <td>{Number(item.ptc).toFixed(2)}</td>
                <td>
                  {item.inStock ? (
                    <span className="badge badge-success">In Stock</span>
                  ) : (
                    <span className="badge badge-warn">Out</span>
                  )}
                </td>
                <td>
                  <div className="row-actions">
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => openEdit(item)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
