import { Link, useOutletContext } from 'react-router-dom'

export default function HomePage() {
  const { data, slug, theme } = useOutletContext()
  const { pharmacy, stock = [], pharmacists = [], settings = {} } = data
  const hours = settings.contactHours || settings.contact_hours || 'Mon–Sat 9:00 AM – 9:00 PM'
  const primaryPh = pharmacists.find((p) => p.is_primary) || pharmacists[0]
  const preview = (stock || []).slice(0, 5)

  const heroTitle =
    theme === 'theme3'
      ? 'Your neighbourhood pharmacy, ready when you are'
      : theme === 'theme4'
        ? 'Health essentials, just around the corner'
        : 'Your Health, Our Priority'

  const heroSub =
    theme === 'theme3'
      ? 'Medicines, baby care and daily health needs. Check stock and collect without waiting.'
      : theme === 'theme4'
        ? 'Send your prescription before you leave home. Collect it from our counter with a proper bill.'
        : 'Get verified medicine details, check stock and stay informed about your pharmacy.'

  return (
    <div className="home">
      {/* HERO */}
      <section className={`hero hero-${theme}`}>
        <div className="container hero-grid">
          <div className="hero-copy">
            {(theme === 'theme1' || theme === 'theme2') && (
              <span className="pill-badge">Licensed · Verified · Transparent</span>
            )}
            <h1>{heroTitle}</h1>
            {theme === 'theme3' && (
              <p className="hero-hindi">असली दवा, सही सलाह, पक्का बिल</p>
            )}
            <p className="hero-sub">{heroSub}</p>
            <div className="hero-ctas">
              <Link to={`/${slug}/stock`} className="btn-pub primary">
                {theme === 'theme3' || theme === 'theme4' ? 'Check medicine stock' : 'Explore Medicine Stock'} →
              </Link>
              <Link to={`/${slug}/licence`} className="btn-pub outline">
                {theme === 'theme4' ? 'See licences' : 'Know More'}
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo-placeholder">
              <span>Pharmacy</span>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP – theme1/2 style */}
      {(theme === 'theme1' || theme === 'theme2') && (
        <section className="trust-strip">
          <div className="container trust-grid">
            <div className="trust-item">
              <span className="trust-ico">🛡️</span>
              <div>
                <strong>100% Licensed</strong>
                <small>Pharmacy</small>
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-ico">📦</span>
              <div>
                <strong>Updated Medicine</strong>
                <small>Stock</small>
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-ico">👨‍⚕️</span>
              <div>
                <strong>Registered</strong>
                <small>Pharmacist</small>
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-ico">🤝</span>
              <div>
                <strong>Transparent</strong>
                <small>Information</small>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Theme3 category cards */}
      {theme === 'theme3' && (
        <section className="section">
          <div className="container">
            <h2 className="section-title">Everything your family needs</h2>
            <div className="cat-grid">
              <div className="cat-card c1">
                <strong>Medicines</strong>
                <span>Prescription and everyday relief</span>
              </div>
              <div className="cat-card c2">
                <strong>Baby care</strong>
                <span>Diapers, wipes and skin care</span>
              </div>
              <div className="cat-card c3">
                <strong>Health devices</strong>
                <span>BP monitors and thermometers</span>
              </div>
              <div className="cat-card c4">
                <strong>Personal care</strong>
                <span>Hygiene, skin and hair</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Theme4 shop by need */}
      {theme === 'theme4' && (
        <section className="section">
          <div className="container">
            <div className="info-pills">
              <div className="info-pill accent">Open · {hours}</div>
              <div className="info-pill">📞 {pharmacy.phone || 'Call us'}</div>
              <div className="info-pill">{pharmacy.premisesAddress?.split(',')[0] || 'Visit us'}</div>
            </div>
            <h2 className="section-title">Shop by need</h2>
            <div className="need-grid">
              <div className="need-card">
                <strong>Daily medicines</strong>
                <span>Prescription and OTC</span>
              </div>
              <div className="need-card">
                <strong>Mother and baby</strong>
                <span>Care for little ones</span>
              </div>
              <div className="need-card">
                <strong>Home checks</strong>
                <span>BP and temperature</span>
              </div>
              <div className="need-card wide">
                <strong>Skin and hygiene</strong>
                <span>Everyday care</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ABOUT + LICENCE */}
      <section className="section">
        <div className="container about-grid">
          <div className="about-copy">
            <p className="eyebrow">About Our Pharmacy</p>
            <h2>A Trusted Pharmacy in Your City</h2>
            <p>
              {pharmacy.name} is committed to providing genuine medicines, professional guidance and
              complete transparency for your better health.
            </p>
            <Link to={`/${slug}/licence`} className="btn-pub primary">
              Learn More →
            </Link>
          </div>
          <div className="licence-cards">
            <div className="lic-row">
              <span>📄</span>
              <div>
                <small>Drug Licence (Form 20)</small>
                <strong>{pharmacy.licenceNumber || '—'}</strong>
              </div>
            </div>
            <div className="lic-row">
              <span>📄</span>
              <div>
                <small>Drug Licence (Form 21)</small>
                <strong>{(pharmacy.licenceForms || '').includes('21') ? pharmacy.licenceNumber || '—' : '—'}</strong>
              </div>
            </div>
            <div className="lic-row">
              <span>📍</span>
              <div>
                <small>Our Address</small>
                <strong>{pharmacy.premisesAddress || '—'}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STOCK PREVIEW */}
      <section className="section stock-section">
        <div className="container stock-layout">
          <div className="stock-intro">
            <p className="eyebrow">Medicine Stock</p>
            <h2>Check Our Latest Medicine Availability</h2>
            <p>Updated weekly for your convenience. Last update: {pharmacy.lastUpdated || '—'}</p>
            <Link to={`/${slug}/stock`} className="btn-pub primary">
              View Full Stock →
            </Link>
          </div>
          <div className="stock-table-wrap">
            <table className="stock-table">
              <thead>
                <tr>
                  <th>Medicine / Brand</th>
                  <th>Generic Name</th>
                  <th>Manufacturer</th>
                  <th>Availability</th>
                </tr>
              </thead>
              <tbody>
                {preview.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <strong>{s.brandName || s.brand_name}</strong>
                    </td>
                    <td>{s.genericName || s.generic_name || '—'}</td>
                    <td>{s.manufacturer || '—'}</td>
                    <td>
                      {(s.inStock !== false && (s.quantity == null || s.quantity > 0)) ? (
                        <span className="avail ok">● In Stock</span>
                      ) : (
                        <span className="avail no">● Out of Stock</span>
                      )}
                    </td>
                  </tr>
                ))}
                {!preview.length && (
                  <tr>
                    <td colSpan={4} style={{ textAlign: 'center', color: '#64748b' }}>
                      Stock list will appear here once updated by the pharmacy.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* PHARMACIST + COMPLIANCE */}
      <section className="section">
        <div className="container dual-cards">
          <div className="info-card">
            <h3>Registered Pharmacist</h3>
            {primaryPh ? (
              <>
                <p className="ph-name">{primaryPh.name}</p>
                <p className="muted">
                  Reg. no: {primaryPh.registration_number || primaryPh.registrationNumber || '—'}
                </p>
                <p className="muted">{primaryPh.qualification || ''}</p>
              </>
            ) : (
              <p className="muted">Pharmacist details will be published by the store.</p>
            )}
            <Link to={`/${slug}/pharmacist`} className="text-link">
              View profile →
            </Link>
          </div>
          <div className="info-card highlight">
            <h3>Fully Compliant</h3>
            <p>
              Licensed, verified and regularly updated for public disclosure. Hours: {hours}
            </p>
            <Link to={`/${slug}/licence`} className="text-link">
              View licences →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
