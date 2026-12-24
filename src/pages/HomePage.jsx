import { Link, useParams, useOutletContext } from 'react-router-dom'

/**
 * HARD-CODED landing / home page.
 * Marketing sections do not use API data.
 * Links use route slug; licence / pharmacist / stock pages load from API.
 */

const CATEGORIES = [
  { ico: '💊', label: 'Prescription' },
  { ico: '🧴', label: 'OTC Care' },
  { ico: '🩺', label: 'Health Devices' },
  { ico: '🌿', label: 'Wellness' },
  { ico: '🧼', label: 'Personal Care' },
  { ico: '🍼', label: 'Baby Care' },
  { ico: '💉', label: 'First Aid' },
  { ico: '🦷', label: 'Dental' },
]

const FEATURES = [
  { ico: '✅', title: 'Genuine Medicines', desc: 'Sourced from authorised distributors with full batch traceability.' },
  { ico: '👨‍⚕️', title: 'Registered Pharmacist', desc: 'Qualified pharmacist available for counselling and guidance.' },
  { ico: '📋', title: 'FSDA Compliant', desc: 'Public licence & weekly stock disclosure as required in Uttar Pradesh.' },
  { ico: '💰', title: 'Transparent Pricing', desc: 'Clear MRP listing. Hospital pharmacies publish PTR & PTC where applicable.' },
]

const SERVICES = [
  { title: 'Prescription dispensing', text: 'Accurate dispensing of prescribed medicines with pharmacist verification.' },
  { title: 'OTC & wellness', text: 'Everyday healthcare, vitamins, and personal care products.' },
  { title: 'Health advice', text: 'Guidance from a registered pharmacist on dosage and usage.' },
]

export default function HomePage() {
  const { slug: paramSlug } = useParams()
  const ctx = useOutletContext() || {}
  const slug = ctx.slug || paramSlug || 'arogya-medical'
  const base = `/${slug}`

  return (
    <>
      <section className="hero-modern">
        <div className="container">
          <div>
            <div className="hero-eyebrow">🏥 Trusted neighbourhood pharmacy</div>
            <h1>
              Your health,
              <br />
              <span>our priority</span>
            </h1>
            <p className="hero-lead">
              Licensed pharmacy in Uttar Pradesh offering genuine medicines, expert advice,
              and transparent public disclosure as required under UP FSDA guidelines.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-lg btn-white" to={`${base}/stock`}>
                View medicine stock
              </Link>
              <Link className="btn btn-lg btn-ghost-white" to={`${base}/licence`}>
                View licence
              </Link>
            </div>
          </div>
          <div className="hero-card">
            <h3>What you can check online</h3>
            <div className="hero-card-row">
              <span>Drug licence</span>
              <strong>Public disclosure</strong>
            </div>
            <div className="hero-card-row">
              <span>Pharmacist</span>
              <strong>Registration details</strong>
            </div>
            <div className="hero-card-row">
              <span>Stock list</span>
              <strong>Updated weekly</strong>
            </div>
            <div className="hero-card-row">
              <span>Pricing</span>
              <strong>MRP on listing</strong>
            </div>
            <Link className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} to={`${base}/pharmacist`}>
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
            {FEATURES.map((f) => (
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
            {CATEGORIES.map((c) => (
              <div key={c.label} className="cat-card">
                <div className="ico">{c.ico}</div>
                <span>{c.label}</span>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link className="btn btn-primary" to={`${base}/stock`}>
              Browse current stock →
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Our services</h2>
            <p>More than a medicine counter — local healthcare support.</p>
          </div>
          <div className="feature-grid">
            {SERVICES.map((s) => (
              <div key={s.title} className="feature-card">
                <h3>{s.title}</h3>
                <p style={{ marginTop: '0.5rem' }}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container about-grid">
          <div className="about-panel">
            <h3>Licensed & regulated</h3>
            <p>
              We operate under valid drug licences issued in Uttar Pradesh and publish required
              public information for your trust and safety.
            </p>
            <div className="about-stats">
              <div>
                <strong>FSDA</strong>
                <span>Compliant disclosure</span>
              </div>
              <div>
                <strong>Weekly</strong>
                <span>Stock updates</span>
              </div>
            </div>
          </div>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem' }}>About our pharmacy</h2>
            <p style={{ color: '#64748b', marginBottom: '1.25rem' }}>
              We serve the local community with genuine medicines and professional guidance from a
              registered pharmacist. Licence, pharmacist registration and weekly stock are published
              on this website as required.
            </p>
            <ul className="checklist">
              <li>Valid Form 20 / Form 21 drug licence on display</li>
              <li>Registered pharmacist on duty</li>
              <li>Weekly stock list published online</li>
              <li>Batch & expiry details for listed medicines</li>
            </ul>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
              <Link className="btn btn-primary" to={`${base}/licence`}>
                Licence details
              </Link>
              <Link className="btn btn-outline" to={`${base}/stock`}>
                Stock list
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>Need a medicine?</h2>
          <p>
            Check our live stock list (updated from the pharmacy admin) or visit us during working
            hours. Pharmacist available for guidance.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link className="btn btn-lg btn-primary" to={`${base}/stock`}>
              Check stock
            </Link>
            <Link
              className="btn btn-lg btn-outline"
              style={{ borderColor: '#475569', color: '#e2e8f0' }}
              to={`${base}/licence`}
            >
              View licence
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
