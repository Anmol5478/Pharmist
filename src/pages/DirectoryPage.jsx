import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PublicAPI } from '../api'

export default function DirectoryPage() {
  const [list, setList] = useState([])
  const [q, setQ] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    PublicAPI.list()
      .then((d) => setList(d.pharmacies || []))
      .catch((e) => setError(e.message))
  }, [])

  const filtered = list.filter((p) => {
    if (!q.trim()) return true
    const t = q.toLowerCase()
    return p.name?.toLowerCase().includes(t) || p.slug?.toLowerCase().includes(t) || p.premises_address?.toLowerCase().includes(t)
  })

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <header style={{ background: '#0f172a', color: '#fff', padding: '2.5rem 0' }}>
        <div className="container">
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.35rem' }}>Find a pharmacy</h1>
          <p style={{ opacity: 0.8 }}>UP FSDA compliant pharmacy websites</p>
        </div>
      </header>
      <div className="container" style={{ padding: '2rem 0' }}>
        <input
          placeholder="Search by name or area…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{ maxWidth: 400, marginBottom: '1.5rem' }}
        />
        {error && <div className="error-box">{error}</div>}
        <div className="feature-grid">
          {filtered.map((p) => (
            <Link key={p.id} to={`/${p.slug}`} className="feature-card" style={{ color: 'inherit' }}>
              <div className="feature-icon">💊</div>
              <h3>{p.name}</h3>
              <p>{p.premises_address || p.slug}</p>
              <span className="badge badge-info" style={{ marginTop: '0.75rem' }}>{p.theme}</span>
            </Link>
          ))}
          {filtered.length === 0 && !error && (
            <p style={{ color: '#64748b' }}>No pharmacies found. Try the demo: <Link to="/arogya-medical" style={{ color: '#0d9488' }}>/arogya-medical</Link></p>
          )}
        </div>
      </div>
    </div>
  )
}
