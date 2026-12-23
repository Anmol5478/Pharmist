import { Link } from 'react-router-dom'
import { usePharmacy } from '../../context/PharmacyContext'
import './PublicPages.css'

const categories = [
  { icon: '💊', label: 'Prescription\nMedicines', path: '/stock' },
  { icon: '🧴', label: 'OTC\nProducts', path: '/stock' },
  { icon: '🩺', label: 'Health Care\nProducts', path: '/stock' },
  { icon: '🧼', label: 'Personal\nCare', path: '/stock' },
  { icon: '🌿', label: 'Wellness\nSupplements', path: '/stock' },
  { icon: '🍼', label: 'Baby\nCare', path: '/stock' },
  { icon: '📱', label: 'Medical\nDevices', path: '/stock' },
]

const features = [
  {
    icon: '🚚',
    title: 'Genuine Medicines',
    desc: 'Licensed stock with verified sources and batch details.',
  },
  {
    icon: '🎧',
    title: 'Expert Support',
    desc: 'Registered pharmacist available for guidance.',
  },
  {
    icon: '🔒',
    title: 'Secure & Trusted',
    desc: 'UP FSDA compliant public disclosure of licence & stock.',
  },
  {
    icon: '🏷️',
    title: 'Transparent Prices',
    desc: 'Clear MRP listing; hospital pharmacies show PTR & PTC.',
  },
]

const testimonials = [
  {
    text: 'Excellent service! Medicines are genuine and the stock list online is very helpful.',
    name: 'Priya Sharma',
    place: 'Ghaziabad',
  },
  {
    text: 'Transparent pricing and a registered pharmacist on site. Highly recommended.',
    name: 'Rohit Verma',
    place: 'Noida',
  },
  {
    text: 'Trusted pharmacy with clear licence details. Keep up the good work!',
    name: 'Neha Gupta',
    place: 'Delhi',
  },
]

export default function HomePage() {
  const { data } = usePharmacy()
  const { pharmacy, pharmacist, stock } = data
  const inStockCount = stock.filter((s) => s.inStock).length

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero-medicare">
        <div className="container hero-medicare-inner">
          <div className="hero-copy">
            <h1>
              Your Health
              <br />
              <span>Our Priority</span>
            </h1>
            <p className="hero-tagline">
              Trusted pharmacy for a healthier tomorrow
            </p>
            <ul className="hero-checks">
              <li>
                <span className="check">✓</span> Genuine Medicines
              </li>
              <li>
                <span className="check">✓</span> Quick Service
              </li>
              <li>
                <span className="check">✓</span> Better Health
              </li>
            </ul>
            <div className="hero-cta-row">
              <Link to="/stock" className="btn btn-primary btn-lg">
                Explore Medicines →
              </Link>
              <Link to="/licence" className="btn btn-ghost">
                View Licence
              </Link>
            </div>
            <div className="hero-trust">
              <span>
                <strong>Licence:</strong> {pharmacy.licenceNumber}
              </span>
              <span>
                <strong>Pharmacist:</strong> {pharmacist.name}
              </span>
              <span>
                <strong>Stock:</strong> {inStockCount} items · Updated{' '}
                {pharmacy.lastUpdated}
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo-card">
              <div className="hero-photo-placeholder">
                <span className="hero-cross">+</span>
                <p>Registered Pharmacist</p>
                <strong>{pharmacist.name}</strong>
              </div>
              <div className="hero-blob" />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section categories-section">
        <div className="container">
          <h2 className="section-title">Our Categories</h2>
          <div className="categories-grid">
            {categories.map((c) => (
              <Link key={c.label} to={c.path} className="category-card">
                <span className="category-icon">{c.icon}</span>
                <span className="category-label">
                  {c.label.split('\n').map((line, i) => (
                    <span key={i}>
                      {line}
                      {i === 0 && <br />}
                    </span>
                  ))}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section about-section">
        <div className="container about-grid">
          <div className="about-visual">
            <div className="about-pills">
              <span className="pill-emoji">💊</span>
              <div className="pill-scatter">
                <span /><span /><span /><span /><span />
              </div>
            </div>
          </div>
          <div className="about-copy">
            <h2>
              About {pharmacy.name}
              <br />
              <span className="about-sub">Care. Trust. Wellness.</span>
            </h2>
            <p>
              At {pharmacy.name}, we believe in providing high-quality medicines
              and healthcare products with utmost care and trust. Our mission is
              to make healthcare simple, accessible and affordable for everyone.
            </p>
            <ul className="about-list">
              <li>
                <span className="check green">✓</span> 100% Genuine Products
              </li>
              <li>
                <span className="check green">✓</span> Expert Pharmacist Support
              </li>
              <li>
                <span className="check green">✓</span> Fast &amp; Reliable Service
              </li>
              <li>
                <span className="check green">✓</span> UP FSDA Compliant Disclosure
              </li>
            </ul>
            <Link to="/pharmacist" className="btn btn-primary">
              Know More →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="section why-section">
        <div className="container">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="why-grid">
            {features.map((f) => (
              <div key={f.title} className="why-card">
                <div className="why-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance strip */}
      <section className="section compliance-strip">
        <div className="container compliance-inner">
          <div>
            <h2>UP FSDA Public Disclosure</h2>
            <p>
              As required by Uttar Pradesh Food Safety &amp; Drug Administration,
              this website publishes our drug licence, registered pharmacist and
              weekly medicine stock for complete transparency.
            </p>
          </div>
          <div className="compliance-links">
            <Link to="/licence" className="btn btn-primary">
              Licence Details
            </Link>
            <Link to="/pharmacist" className="btn btn-outline-light">
              Pharmacist
            </Link>
            <Link to="/stock" className="btn btn-outline-light">
              Medicine Stock
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="container">
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <div key={t.name} className="testimonial-card">
                <div className="stars">★★★★★</div>
                <p className="testimonial-text">&ldquo;{t.text}&rdquo;</p>
                <div className="testimonial-author">
                  <div className="author-avatar">
                    {t.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.place}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / Contact CTA */}
      <section className="newsletter-section">
        <div className="container newsletter-inner">
          <div className="newsletter-copy">
            <span className="newsletter-icon">✉</span>
            <div>
              <h3>Stay Healthy, Stay Informed!</h3>
              <p>Visit us or check our weekly updated medicine stock online.</p>
            </div>
          </div>
          <div className="newsletter-actions">
            <Link to="/stock" className="btn btn-yellow">
              View Stock
            </Link>
            {pharmacy.phone && (
              <a href={`tel:${pharmacy.phone.replace(/\s/g, '')}`} className="btn btn-outline-light">
                Call {pharmacy.phone}
              </a>
            )}
          </div>
        </div>
      </section>

      {pharmacy.isHospitalPharmacy && (
        <section className="container" style={{ paddingBottom: '2rem' }}>
          <div className="hospital-banner">
            <strong>Hospital Pharmacy – Price Transparency</strong>
            <p>
              PTR (Price to Retail) and PTC (Price to Consumer) are published for
              each medicine as directed by UPFSDA.
            </p>
            <Link to="/stock">View price list →</Link>
          </div>
        </section>
      )}
    </div>
  )
}
