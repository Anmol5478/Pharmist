import { useEffect, useState } from 'react'
import { Outlet, NavLink, useParams, Link } from 'react-router-dom'
import { PublicAPI } from '../api'
import './themes.css'

function normalizeTheme(t) {
  const map = {
    classic: 'theme1',
    modern: 'theme2',
    green: 'theme3',
    corporate: 'theme4',
    theme1: 'theme1',
    theme2: 'theme2',
    theme3: 'theme3',
    theme4: 'theme4',
  }
  return map[t] || 'theme1'
}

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
        if (!cancelled) {
          setData(d)
          setError('')
        }
      })
      .catch((e) => {
        if (!cancelled) setError(e.message || 'Pharmacy not found')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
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
          <p style={{ color: '#64748b', marginBottom: '1.25rem' }}>
            {error || 'This pharmacy site is unavailable.'}
          </p>
          <Link to="/" className="btn-pub primary">
            Find a pharmacy
          </Link>
        </div>
      </div>
    )
  }

  const theme = normalizeTheme(data.pharmacy.theme)
  const { pharmacy } = data
  const hours =
    data.settings?.contactHours ||
    data.settings?.contact_hours ||
    'Mon–Sat 9:00 AM – 9:00 PM'
  const isDarkHeader = theme === 'theme3'

  return (
    <div className="pub-root" data-theme={theme}>
      {/* Optional slim top bar for theme3 */}
      {theme === 'theme3' && (
        <div className="pub-slim-bar">
          Open {hours}. Call {pharmacy.phone || '—'} to check availability.
        </div>
      )}

      <header className={`pub-header ${isDarkHeader ? 'dark' : ''}`}>
        <div className="container pub-header-inner">
          <Link to={`/${slug}`} className="pub-brand">
            <div className="pub-brand-icon">+</div>
            <div>
              <strong>{pharmacy.name}</strong>
              {(theme === 'theme1' || theme === 'theme2') && (
                <small>Licensed · Verified · Transparent</small>
              )}
            </div>
          </Link>
          <nav className="pub-nav">
            <NavLink end to={`/${slug}`}>
              Home
            </NavLink>
            <NavLink to={`/${slug}/stock`}>Medicine Stock</NavLink>
            <NavLink to={`/${slug}/licence`}>Licences & Compliance</NavLink>
            <NavLink to={`/${slug}/pharmacist`}>Pharmacist</NavLink>
          </nav>
          <div className="pub-header-actions">
            {pharmacy.phone && (
              <a className="btn-pub primary sm" href={`tel:${pharmacy.phone}`}>
                Call {pharmacy.phone}
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="pub-main">
        <Outlet context={{ data, slug, theme }} />
      </main>

      <footer className="pub-footer">
        <div className="container pub-footer-grid">
          <div>
            <div className="pub-brand footer-brand">
              <div className="pub-brand-icon">+</div>
              <div>
                <strong>{pharmacy.name}</strong>
                <small>Your Health. Our Priority.</small>
              </div>
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            <p>
              <Link to={`/${slug}`}>Home</Link>
            </p>
            <p>
              <Link to={`/${slug}/stock`}>Medicine Stock</Link>
            </p>
            <p>
              <Link to={`/${slug}/licence`}>Licences</Link>
            </p>
            <p>
              <Link to={`/${slug}/pharmacist`}>Pharmacist</Link>
            </p>
          </div>
          <div>
            <h4>Contact Us</h4>
            <p>{pharmacy.premisesAddress || '—'}</p>
            {pharmacy.phone && <p>📞 {pharmacy.phone}</p>}
            {pharmacy.email && <p>✉️ {pharmacy.email}</p>}
          </div>
          <div>
            <h4>Compliance</h4>
            <p>Licence: {pharmacy.licenceNumber || '—'}</p>
            <p>{pharmacy.licenceForms || 'Form 20 & 21'}</p>
            <p>GSTIN: {pharmacy.gstin || '—'}</p>
            <p className="footer-updated">Last updated: {pharmacy.lastUpdated || '—'}</p>
          </div>
        </div>
        <div className="container pub-footer-bottom">
          <span>
            © {new Date().getFullYear()} {pharmacy.name}. All rights reserved.
          </span>
          <span>Updated weekly for public disclosure</span>
        </div>
      </footer>
    </div>
  )
}
