import { Link } from 'react-router-dom'
import { usePharmacy } from '../../context/PharmacyContext'
import './AdminPages.css'

export default function AdminDashboard() {
  const { data } = usePharmacy()
  const { pharmacy, pharmacist, stock } = data
  const inStock = stock.filter((s) => s.inStock).length
  const outStock = stock.length - inStock

  return (
    <div>
      <div className="admin-page-header">
        <h1>Dashboard</h1>
        <p>Overview of public website content · Last updated: {pharmacy.lastUpdated}</p>
      </div>

      <div className="dash-stats">
        <div className="stat-card card">
          <span className="stat-label">Total Medicines</span>
          <span className="stat-value">{stock.length}</span>
        </div>
        <div className="stat-card card">
          <span className="stat-label">In Stock</span>
          <span className="stat-value success">{inStock}</span>
        </div>
        <div className="stat-card card">
          <span className="stat-label">Out of Stock</span>
          <span className="stat-value warn">{outStock}</span>
        </div>
        <div className="stat-card card">
          <span className="stat-label">Hospital Pharmacy</span>
          <span className="stat-value">
            {pharmacy.isHospitalPharmacy ? 'Yes' : 'No'}
          </span>
        </div>
      </div>

      <div className="dash-grid">
        <div className="card dash-panel">
          <h3>Pharmacy</h3>
          <p>
            <strong>{pharmacy.name}</strong>
          </p>
          <p className="muted">{pharmacy.licenceNumber}</p>
          <p className="muted">{pharmacy.premisesAddress}</p>
          <Link to="/admin/pharmacy" className="btn btn-outline btn-sm">
            Edit Pharmacy
          </Link>
        </div>
        <div className="card dash-panel">
          <h3>Pharmacist</h3>
          <p>
            <strong>{pharmacist.name}</strong>
          </p>
          <p className="muted">{pharmacist.registrationNumber}</p>
          <p className="muted">{pharmacist.qualification}</p>
          <Link to="/admin/pharmacist" className="btn btn-outline btn-sm">
            Edit Pharmacist
          </Link>
        </div>
        <div className="card dash-panel">
          <h3>UPFSDA Compliance Checklist</h3>
          <ul className="checklist">
            <li className="done">Drug licence number displayed</li>
            <li className="done">Licence holder &amp; premises address</li>
            <li className="done">Pharmacist name &amp; registration no.</li>
            <li className={pharmacist.photo ? 'done' : 'pending'}>
              Pharmacist photograph {pharmacist.photo ? '' : '(upload recommended)'}
            </li>
            <li className="done">Medicine stock list published</li>
            <li className="done">Weekly update timestamp shown</li>
            {pharmacy.isHospitalPharmacy && (
              <li className="done">PTR &amp; PTC prices for hospital pharmacy</li>
            )}
          </ul>
          <Link to="/" className="btn btn-primary btn-sm" target="_blank">
            Preview Public Site
          </Link>
        </div>
      </div>
    </div>
  )
}
