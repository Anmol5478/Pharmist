import { useState } from 'react'
import { usePharmacy } from '../../context/PharmacyContext'
import './AdminPages.css'

export default function AdminSettings() {
  const { data, changePassword, resetToDefaults } = usePharmacy()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [msg, setMsg] = useState('')

  const handlePassword = (e) => {
    e.preventDefault()
    if (password.length < 6) {
      setMsg('Password must be at least 6 characters')
      return
    }
    if (password !== confirm) {
      setMsg('Passwords do not match')
      return
    }
    changePassword(password)
    setPassword('')
    setConfirm('')
    setMsg('Password updated successfully')
  }

  const handleReset = () => {
    if (
      window.confirm(
        'Reset all pharmacy data to sample defaults? This cannot be undone.'
      )
    ) {
      resetToDefaults()
      setMsg('Data reset to defaults')
    }
  }

  return (
    <div>
      <div className="admin-page-header">
        <h1>Settings</h1>
        <p>Account and data management</p>
      </div>

      {msg && <div className="save-toast">{msg}</div>}

      <form className="card form-card" onSubmit={handlePassword}>
        <h3>Change Admin Password</h3>
        <p className="muted" style={{ marginBottom: '1rem' }}>
          Current username: <strong>{data.credentials.username}</strong>
        </p>
        <div className="grid-2">
          <div className="form-group">
            <label>New Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary">
          Update Password
        </button>
      </form>

      <div className="card form-card" style={{ marginTop: '1.5rem' }}>
        <h3>Danger Zone</h3>
        <p className="muted" style={{ marginBottom: '1rem' }}>
          Reset all data (pharmacy, pharmacist, stock) to the built-in sample
          values. Useful for demos.
        </p>
        <button className="btn btn-danger" onClick={handleReset}>
          Reset to Sample Data
        </button>
      </div>
    </div>
  )
}
