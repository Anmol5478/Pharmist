import { useEffect, useState } from 'react'
import { Outlet, NavLink, useParams, Link } from 'react-router-dom'
import { PublicAPI } from '../api'
import './themes.css'

export default function PublicLayout() {
  const { slug } = useParams()
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    PublicAPI.bySlug(slug)
      .then((d) => {
        if (!cancelled) { setData(d); setError('') }
      })
      .catch((e) => {
        if (!cancelled) setError(e.message || 'Pharmacy not found')
      })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [slug])

  if (loading) {
    return (
      <div className="center-msg">
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>💊</div>
          Loading pharmacy website…
        </div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="center-msg">
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: '0.5rem' }}>Website not found</h2>
          <p style={{ color: '#64748b', marginBottom: '1.25rem' }}>{error || 'This pharmacy site is unavailable.'}</p>
          <Link to="/" className="btn btn-primary">Find a pharmacy</Link>
        </div>
      </div>
    )
  }

  const theme = data.pharmacy.theme || 'classic'
  const { pharmacy } = data
  const hours = data.settings?.contact_hours || 'Mon–Sat 9:00 AM – 9:00 PM'

  return (
    <div className={`public-site theme-${theme}`}>
      <div className="pub-topbar">
        <div className="container">
          <span>📞 {pharmacy.phone || '—'}</span>
          <span>🕒 {hours}</span>
          <span>📍 {pharmacy.premisesAddress?.split(',').slice(-2).join(',').trim() || 'Uttar Pradesh'}</span>
        </div>
      </div>

      <header className="pub-header">
        <div className="container pub-header-inner">
          <Link to={`/${slug}`} className="pub-brand">
            <div className="pub-brand-icon">💊</div>
            <div>
              <strong>{pharmacy.name}</strong>
              <small>Licensed Pharmacy · UP FSDA</small>
            </div>
          </Link>
          <nav className="pub-nav">
            <NavLink end to={`/${slug}`}>Home</NavLink>
            <NavLink to={`/${slug}/licence`}>Licence</NavLink>
            <NavLink to={`/${slug}/pharmacist`}>Pharmacist</NavLink>
            <NavLink to={`/${slug}/stock`}>Stock</NavLink>
            <NavLink to={`/${slug}/stock`} className="nav-cta">Order / Enquiry</NavLink>
          </nav>
        </div>
      </header>

      <main>
        <Outlet context={{ data, slug }} />
      </main>

      <footer className="pub-footer">
        <div className="container">
          <div className="pub-footer-grid">
            <div>
              <h4>{pharmacy.name}</h4>
              <p>{pharmacy.premisesAddress || '—'}</p>
              <p style={{ marginTop: '0.5rem' }}>
                {pharmacy.phone && <>📞 {pharmacy.phone}<br /></>}
                {pharmacy.email && <>✉️ {pharmacy.email}</>}
              </p>
            </div>
            <div>
              <h4>Quick links</h4>
              <p><Link to={`/${slug}`}>Home</Link></p>
              <p><Link to={`/${slug}/licence`}>Drug Licence</Link></p>
              <p><Link to={`/${slug}/pharmacist`}>Pharmacist</Link></p>
              <p><Link to={`/${slug}/stock`}>Medicine Stock</Link></p>
            </div>
            <div>
              <h4>Compliance</h4>
              <p>Licence: {pharmacy.licenceNumber || '—'}</p>
              <p>{pharmacy.licenceForms || 'Form 20 & 21'}</p>
              <p>GSTIN: {pharmacy.gstin || '—'}</p>
            </div>
            <div>
              <h4>Hours</h4>
              <p>{hours}</p>
              <p style={{ marginTop: '0.75rem', fontSize: '0.8rem' }}>
                Public disclosure as required under UP FSDA / Drugs & Cosmetics Rules.
              </p>
            </div>
          </div>
          <div className="pub-footer-bottom">
            <span>© {new Date().getFullYear()} {pharmacy.name}. All rights reserved.</span>
            <span>Last updated: {pharmacy.lastUpdated || '—'}</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
