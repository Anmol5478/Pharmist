import { usePharmacy } from '../../context/PharmacyContext'
import './PublicPages.css'

export default function LicencePage() {
  const { data } = usePharmacy()
  const { pharmacy } = data

  return (
    <div className="container">
      <div className="page-header">
        <h1>Drug Licence Details</h1>
        <p>
          Public disclosure as required under UP Food Safety &amp; Drug
          Administration (UPFSDA) directions.
        </p>
      </div>

      <div className="card detail-card">
        <div className="detail-row">
          <span className="detail-label">Pharmacy / Firm Name</span>
          <span className="detail-value">{pharmacy.name}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Drug Licence Number</span>
          <span className="detail-value mono">{pharmacy.licenceNumber}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Licence Forms</span>
          <span className="detail-value">{pharmacy.licenceForms}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Licence Holder Name</span>
          <span className="detail-value">{pharmacy.licenceHolder}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Licensed Premises Address</span>
          <span className="detail-value">{pharmacy.premisesAddress}</span>
        </div>
        {pharmacy.gstin && (
          <div className="detail-row">
            <span className="detail-label">GSTIN</span>
            <span className="detail-value mono">{pharmacy.gstin}</span>
          </div>
        )}
        <div className="detail-row">
          <span className="detail-label">Contact Phone</span>
          <span className="detail-value">{pharmacy.phone}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Email</span>
          <span className="detail-value">{pharmacy.email}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Hospital / In-patient Pharmacy</span>
          <span className="detail-value">
            {pharmacy.isHospitalPharmacy ? (
              <span className="badge badge-warn">Yes</span>
            ) : (
              <span className="badge badge-muted">No (Retail)</span>
            )}
          </span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Information Last Updated</span>
          <span className="detail-value">{pharmacy.lastUpdated}</span>
        </div>
      </div>
    </div>
  )
}
