import { Link } from 'react-router-dom'

/**
 * Hard-coded entry page for the client app (no API).
 * Links into a demo pharmacy site; real sites are /:slug with API data on other pages.
 */
export default function DirectoryPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#fff' }}>
      <header
        style={{
          background: 'linear-gradient(160deg, #0f172a 0%, #134e4a 50%, #0d9488 100%)',
          color: '#fff',
          padding: '4.5rem 0 4rem',
        }}
      >
        <div className="container" style={{ textAlign: 'center', maxWidth: 640 }}>
          <div
            style={{
              display: 'inline-block',
              background: 'rgba(255,255,255,0.12)',
              padding: '0.35rem 0.9rem',
              borderRadius: 999,
              fontSize: '0.85rem',
              fontWeight: 600,
              marginBottom: '1.25rem',
            }}
          >
            UP FSDA compliant pharmacy websites
          </div>
          <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.6rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '1rem' }}>
            Your trusted pharmacy, online
          </h1>
          <p style={{ opacity: 0.9, fontSize: '1.05rem', marginBottom: '2rem', lineHeight: 1.65 }}>
            Modern public website with licence disclosure, registered pharmacist details, and weekly
            medicine stock — managed by the pharmacy from their admin panel.
          </p>
          <Link
            to="/arogya-medical"
            className="btn btn-lg"
            style={{
              background: '#fff',
              color: '#0f766e',
              fontWeight: 700,
              boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
            }}
          >
            Open demo pharmacy →
          </Link>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>On every pharmacy website</h2>
            <p>Landing page is fixed design. Licence, pharmacist and stock load from the live API.</p>
          </div>
          <div className="feature-grid">
            {[
              { ico: '🏠', t: 'Hard-coded home', d: 'Hero, services and about stay the same for a polished look.' },
              { ico: '📜', t: 'Licence from API', d: 'Drug licence number, forms, holder and premises from the backend.' },
              { ico: '👨‍⚕️', t: 'Pharmacist from API', d: 'Name, registration and photo managed in admin.' },
              { ico: '💊', t: 'Stock from API', d: 'Weekly list with batch, expiry, MRP — updated by pharmacy admin.' },
            ].map((x) => (
              <div key={x.t} className="feature-card">
                <div className="feature-icon">{x.ico}</div>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link className="btn btn-primary" to="/arogya-medical">
              View Arogya Medical Store
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
