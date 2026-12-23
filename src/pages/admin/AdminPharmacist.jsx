import { useState } from 'react'
import { usePharmacy } from '../../context/PharmacyContext'
import './AdminPages.css'

export default function AdminPharmacist() {
  const { data, updatePharmacist } = usePharmacy()
  const [form, setForm] = useState({ ...data.pharmacist })
  const [saved, setSaved] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setSaved(false)
  }

  const handlePhoto = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setForm((f) => ({ ...f, photo: reader.result }))
      setSaved(false)
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    updatePharmacist(form)
    setSaved(true)
  }

  return (
    <div>
      <div className="admin-page-header">
        <h1>Registered Pharmacist</h1>
        <p>Name, registration number and photograph for public display</p>
      </div>

      <form className="card form-card" onSubmit={handleSubmit}>
        {saved && <div className="save-toast">Saved successfully</div>}
        <div className="pharmacist-edit">
          <div className="photo-upload">
            {form.photo ? (
              <img src={form.photo} alt="Pharmacist" />
            ) : (
              <div className="photo-placeholder">Photo</div>
            )}
            <label className="btn btn-outline btn-sm">
              Upload Photo
              <input type="file" accept="image/*" onChange={handlePhoto} hidden />
            </label>
          </div>
          <div className="pharmacist-fields">
            <div className="form-group">
              <label>Full Name *</label>
              <input name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Registration Number *</label>
              <input
                name="registrationNumber"
                value={form.registrationNumber}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Qualification</label>
              <input
                name="qualification"
                value={form.qualification}
                onChange={handleChange}
                placeholder="e.g. B.Pharm, D.Pharm"
              />
            </div>
          </div>
        </div>
        <button type="submit" className="btn btn-primary">
          Save Pharmacist Details
        </button>
      </form>
    </div>
  )
}
