import { useState } from 'react'
import { usePharmacy } from '../../context/PharmacyContext'
import './AdminPages.css'

export default function AdminPharmacy() {
  const { data, updatePharmacy } = usePharmacy()
  const [form, setForm] = useState({ ...data.pharmacy })
  const [saved, setSaved] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((f) => ({
      ...f,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setSaved(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    updatePharmacy(form)
    setSaved(true)
  }

  return (
    <div>
      <div className="admin-page-header">
        <h1>Pharmacy Details</h1>
        <p>Licence and premises information shown on the public website</p>
      </div>

      <form className="card form-card" onSubmit={handleSubmit}>
        {saved && <div className="save-toast">Saved successfully</div>}
        <div className="grid-2">
          <div className="form-group">
            <label>Pharmacy / Firm Name *</label>
            <input name="name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Drug Licence Number *</label>
            <input
              name="licenceNumber"
              value={form.licenceNumber}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div className="grid-2">
          <div className="form-group">
            <label>Licence Forms</label>
            <input
              name="licenceForms"
              value={form.licenceForms}
              onChange={handleChange}
              placeholder="e.g. Form 20 & Form 21"
            />
          </div>
          <div className="form-group">
            <label>Licence Holder Name *</label>
            <input
              name="licenceHolder"
              value={form.licenceHolder}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div className="form-group">
          <label>Licensed Premises Address *</label>
          <textarea
            name="premisesAddress"
            value={form.premisesAddress}
            onChange={handleChange}
            rows={2}
            required
          />
        </div>
        <div className="grid-2">
          <div className="form-group">
            <label>Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="grid-2">
          <div className="form-group">
            <label>GSTIN</label>
            <input name="gstin" value={form.gstin} onChange={handleChange} />
          </div>
          <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="isHospitalPharmacy"
                checked={form.isHospitalPharmacy}
                onChange={handleChange}
              />
              Hospital / In-patient pharmacy (show PTR &amp; PTC)
            </label>
          </div>
        </div>
        <button type="submit" className="btn btn-primary">
          Save Pharmacy Details
        </button>
      </form>
    </div>
  )
}
