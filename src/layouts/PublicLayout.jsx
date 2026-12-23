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
              <span className="brand-sub">Pharmacy and medical store</span>
            </div>
          </Link>
          <nav className="public-nav">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/licence">Licence</NavLink>
            <NavLink to="/pharmacist">Pharmacist</NavLink>
            <NavLink to="/stock">Medicine Stock</NavLink>
          </nav>
          <Link to="/admin/login" className="btn btn-outline btn-sm admin-link">
            Admin
          </Link>
        </div>
      </header>

      <main className="public-main">
        <Outlet />
      </main>

      <footer className="public-footer">
        <div className="container footer-inner">
          <div>
            <strong>{pharmacy.name}</strong>
            <p>{pharmacy.premisesAddress}</p>
            <p>
              Licence: {pharmacy.licenceNumber} · Last updated:{' '}
              {pharmacy.lastUpdated}
            </p>
          </div>
          <div className="footer-compliance">
            <p>
              This website complies with UP Food Safety &amp; Drug Administration
              (UPFSDA) directions for public disclosure of pharmacy licence,
              registered pharmacist and weekly medicine stock.
            </p>
            <p className="footer-note">
              Information is updated weekly. Prices shown are indicative; please
              confirm at the counter.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
