import { usePharmacy } from '../../context/PharmacyContext'
import './PublicPages.css'

export default function PharmacistPage() {
  const { data } = usePharmacy()
  const { pharmacist, pharmacy } = data

  return (
    <div className="container">
      <div className="page-header">
        <h1>Registered Pharmacist</h1>
        <p>
          Appointed registered pharmacist details as required by UPFSDA for
          public display.
        </p>
      </div>

      <div className="card pharmacist-card">
        <div className="pharmacist-photo">
          {pharmacist.photo ? (
            <img src={pharmacist.photo} alt={pharmacist.name} />
          ) : (
            <div className="photo-placeholder">
              {pharmacist.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </div>
          )}
        </div>
        <div className="pharmacist-info">
          <h2>{pharmacist.name}</h2>
          <div className="detail-row">
            <span className="detail-label">Registration Number</span>
            <span className="detail-value mono">
              {pharmacist.registrationNumber}
            </span>
          </div>
          {pharmacist.qualification && (
            <div className="detail-row">
              <span className="detail-label">Qualification</span>
              <span className="detail-value">{pharmacist.qualification}</span>
            </div>
          )}
          <div className="detail-row">
            <span className="detail-label">Pharmacy</span>
            <span className="detail-value">{pharmacy.name}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Last Updated</span>
            <span className="detail-value">{pharmacy.lastUpdated}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
