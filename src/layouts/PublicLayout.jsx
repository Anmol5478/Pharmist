import { NavLink, Outlet, Link } from 'react-router-dom'
import { usePharmacy } from '../context/PharmacyContext'
import './PublicLayout.css'

export default function PublicLayout() {
  const { data } = usePharmacy()
  const { pharmacy } = data

  return (
    <div className="public-layout">
      <header className="public-header">
        <div className="container header-inner">
          <Link to="/" className="brand">
            <span className="brand-icon">+</span>
            <div>
              <strong>{pharmacy.name}</strong>
              <span className="brand-sub">Pharmacy</span>
            </div>
          </Link>

          <nav className="public-nav">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/stock">Medicines</NavLink>
            <NavLink to="/licence">Licence</NavLink>
            <NavLink to="/pharmacist">Pharmacist</NavLink>
            <NavLink to="/stock">Stock</NavLink>
          </nav>

          <div className="header-actions">
            <div className="header-search">
              <span className="search-icon">🔍</span>
              <input type="search" placeholder="Search medicines..." readOnly onClick={() => (window.location.href = '/stock')} />
            </div>
            <Link to="/admin/login" className="btn btn-outline btn-sm admin-link">
              Admin
            </Link>
          </div>
        </div>
      </header>

      <main className="public-main">
        <Outlet />
      </main>

      <footer className="public-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="brand footer-logo">
              <span className="brand-icon">+</span>
              <div>
                <strong>{pharmacy.name}</strong>
                <span className="brand-sub">Your Health. Our Priority.</span>
              </div>
            </div>
            <p className="footer-desc">
              UP FSDA compliant public disclosure of licence, registered
              pharmacist and weekly medicine stock.
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/stock">Medicines</Link>
            <Link to="/licence">Licence</Link>
            <Link to="/pharmacist">Pharmacist</Link>
          </div>

          <div className="footer-col">
            <h4>Compliance</h4>
            <span>✓ Drug Licence Details</span>
            <span>✓ Registered Pharmacist</span>
            <span>✓ Weekly Stock Update</span>
            {pharmacy.isHospitalPharmacy && <span>✓ PTR &amp; PTC Prices</span>}
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            {pharmacy.phone && <span>📞 {pharmacy.phone}</span>}
            {pharmacy.email && <span>✉ {pharmacy.email}</span>}
            <span>📍 {pharmacy.premisesAddress}</span>
            <span className="footer-licence">Licence: {pharmacy.licenceNumber}</span>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <span>
              © {new Date().getFullYear()} {pharmacy.name}. All rights reserved.
            </span>
            <span>Last updated: {pharmacy.lastUpdated} · UP FSDA Compliant</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
