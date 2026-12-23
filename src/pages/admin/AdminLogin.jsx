import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { usePharmacy } from '../../context/PharmacyContext'
import './AdminPages.css'

export default function AdminLogin() {
  const { login, isAuthenticated } = usePharmacy()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (isAuthenticated) {
    navigate('/admin', { replace: true })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (login(username, password)) {
      navigate('/admin')
    } else {
      setError('Invalid username or password')
    }
  }

  return (
    <div className="login-page">
      <div className="login-card card">
        <div className="login-header">
          <span className="brand-icon">+</span>
          <h1>Admin Portal</h1>
          <p>Manage pharmacy public disclosure information</p>
        </div>
        <form onSubmit={handleSubmit}>
          {error && <div className="login-error">{error}</div>}
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Sign In
          </button>
        </form>
        <p className="login-hint">
          Default: <code>admin</code> / <code>admin123</code>
        </p>
        <Link to="/" className="login-back">
          ← Back to public website
        </Link>
      </div>
    </div>
  )
}
