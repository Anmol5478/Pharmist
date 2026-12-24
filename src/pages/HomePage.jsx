import { Link, useOutletContext } from 'react-router-dom'

const categories = [
  { ico: '💊', label: 'Prescription' },
  { ico: '🧴', label: 'OTC Care' },
  { ico: '🩺', label: 'Health Devices' },
  { ico: '🌿', label: 'Wellness' },
  { ico: '🧼', label: 'Personal Care' },
  { ico: '🍼', label: 'Baby Care' },
  { ico: '💉', label: 'First Aid' },
  { ico: '🦷', label: 'Dental' },
]

const features = [
  { ico: '✅', title: 'Genuine Medicines', desc: 'Sourced from authorised distributors with full batch traceability.' },
  { ico: '👨‍⚕️', title: 'Registered Pharmacist', desc: 'Qualified pharmacist available for counselling and guidance.' },
  { ico: '📋', title: 'FSDA Compliant', desc: 'Public licence & weekly stock disclosure as required in Uttar Pradesh.' },
  { ico: '💰', title: 'Transparent Pricing', desc: 'Clear MRP listing. Hospital pharmacies publish PTR & PTC.' },
]

export default function HomePage() {
  const { data, slug } = useOutletContext()
  const { pharmacy, pharmacists, stock, settings } = data
  const primary = pharmacists?.find((p) => p.is_primary) || pharmacists?.[0]
  const inStock = (stock || []).filter((s) => s.inStock).length
  const hours = settings?.contact_hours || 'Mon–Sat 9:00 AM – 9:00 PM'

  return (
    <>
      <section className="hero-modern">
        <div className="container">
          <div>
            <div className="hero-eyebrow">🏥 Trusted neighbourhood pharmacy</div>
            <h1>Your health,<br /><span>our priority</span></h1>
            <p className="hero-lead">
              {pharmacy.name} — licensed pharmacy in Uttar Pradesh offering genuine medicines,
              expert advice, and transparent public disclosure.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-lg btn-white" to={`/${slug}/stock`}>View medicine stock</Link>
              <Link className="btn btn-lg btn-ghost-white" to={`/${slug}/licence`}>View licence</Link>
            </div>
          </div>
          <div className="hero-card">
            <h3>Quick info</h3>
            <div className="hero-card-row"><span>Pharmacy</span><strong>{pharmacy.name}</strong></div>
            <div className="hero-card-row"><span>Licence</span><strong>{pharmacy.licenceNumber || '—'}</strong></div>
            <div className="hero-card-row"><span>Pharmacist</span><strong>{primary?.name || '—'}</strong></div>
            <div className="hero-card-row"><span>In stock</span><strong>{inStock} items</strong></div>
            <div className="hero-card-row"><span>Hours</span><strong>{hours}</strong></div>
            <Link className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} to={`/${slug}/pharmacist`}>
              Meet our pharmacist
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Why choose us</h2>
            <p>Quality care backed by compliance and transparency.</p>
          </div>
          <div className="feature-grid">
            {features.map((f) => (
              <div key={f.title} className="feature-card">
                <div className="feature-icon">{f.ico}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>What we offer</h2>
            <p>Wide range of medicines and healthcare products.</p>
          </div>
          <div className="cat-grid">
            {categories.map((c) => (
              <div key={c.label} className="cat-card">
                <div className="ico">{c.ico}</div>
                <span>{c.label}</span>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link className="btn btn-primary" to={`/${slug}/stock`}>Browse current stock →</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div className="about-panel">
            <h3>Licensed & regulated</h3>
            <p>
              We operate under valid drug licences issued in Uttar Pradesh and publish required
              public information for your trust and safety.
            </p>
            <div className="about-stats">
              <div><strong>{inStock}</strong><span>Items in stock</span></div>
              <div><strong>{pharmacists?.length || 0}</strong><span>Pharmacist(s)</span></div>
            </div>
          </div>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem' }}>About {pharmacy.name}</h2>
            <p style={{ color: '#64748b', marginBottom: '1.25rem' }}>
              Located at {pharmacy.premisesAddress || 'our licensed premises'}, we serve the local
              community with genuine medicines and professional guidance from a registered pharmacist.
            </p>
            <ul className="checklist">
              <li>Valid Form 20 / Form 21 drug licence on display</li>
              <li>Registered pharmacist on duty</li>
              <li>Weekly stock list published online</li>
              <li>Batch & expiry details for listed medicines</li>
              {pharmacy.isHospitalPharmacy && <li>Hospital pharmacy: PTR & PTC disclosed</li>}
            </ul>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
              <Link className="btn btn-primary" to={`/${slug}/licence`}>Licence details</Link>
              <Link className="btn btn-outline" to={`/${slug}/stock`}>Stock list</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>Need a medicine?</h2>
          <p>Check our live stock list or visit us during working hours. Pharmacist available for guidance.</p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link className="btn btn-lg btn-primary" to={`/${slug}/stock`}>Check stock</Link>
            {pharmacy.phone && (
              <a className="btn btn-lg btn-outline" style={{ borderColor: '#475569', color: '#e2e8f0' }} href={`tel:${pharmacy.phone.replace(/\s/g, '')}`}>
                Call {pharmacy.phone}
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
