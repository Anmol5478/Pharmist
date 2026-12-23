import { Link } from 'react-router-dom'
import { usePharmacy } from '../../context/PharmacyContext'
import './PublicPages.css'
import './HomePage.css'

export default function HomePage() {
  const { data } = usePharmacy()
  const { pharmacy, pharmacist, stock } = data
  const inStock = stock.filter((s) => s.inStock).length
  const query = encodeURIComponent(`${pharmacy.name}, ${pharmacy.premisesAddress}`)
  const tel = (pharmacy.phone || '').replace(/[^\d+]/g, '')

  return (
    <>
      <section className="home-hero">
        <div className="container split">
          <div>
            <h1>{pharmacy.name}</h1>
            <p className="lead">Your neighbourhood pharmacy for medicines and everyday health needs.</p>
            <p className="hero-addr">{pharmacy.premisesAddress}</p>
            <div className="actions">
              <Link to="/stock" className="btn btn-primary">Check medicine stock</Link>
              {tel && <a href={`tel:${tel}`} className="btn btn-outline">Call {pharmacy.phone}</a>}
            </div>
          </div>
          {/* To use a real photo, put it in /public and change this src */}
          <img className="hero-img" src="/storefront.svg" alt="Pharmacy storefront" />
        </div>
      </section>

      <section className="container home-section split" id="about">
        <div>
          <h2>About our pharmacy</h2>
          <p>
            {pharmacy.name} is a licensed pharmacy run by {pharmacy.licenceHolder}.
            Our registered pharmacist, {pharmacist.name} ({pharmacist.qualification}),
            is here to dispense your prescription and answer questions about your medicines.
          </p>
          <p>
            We publish our drug licence, pharmacist details and medicine stock online,
            so you can check them before you visit.
          </p>
        </div>
        <ul className="links-list">
          <li><Link to="/stock"><strong>Medicine stock</strong><span>{inStock} of {stock.length} listed items in stock, updated {pharmacy.lastUpdated}</span></Link></li>
          <li><Link to="/pharmacist"><strong>Registered pharmacist</strong><span>{pharmacist.name}, {pharmacist.registrationNumber}</span></Link></li>
          <li><Link to="/licence"><strong>Drug licence</strong><span>{pharmacy.licenceNumber} ({pharmacy.licenceForms})</span></Link></li>
        </ul>
      </section>

      {pharmacy.isHospitalPharmacy && (
        <section className="container home-section">
          <h2>Price transparency</h2>
          <p>As a hospital pharmacy, we publish the manufacturer, brand and generic names, PTR and PTC for each medicine.</p>
        </section>
      )}

      <section className="visit" id="visit">
        <div className="container split">
          <div>
            <h2>Visit us</h2>
            <address>{pharmacy.premisesAddress}</address>
            {pharmacy.phone && <p>Phone: <a href={`tel:${tel}`}>{pharmacy.phone}</a></p>}
            {pharmacy.email && <p>Email: <a href={`mailto:${pharmacy.email}`}>{pharmacy.email}</a></p>}
            <a className="btn btn-primary" target="_blank" rel="noreferrer"
              href={`https://www.google.com/maps/search/?api=1&query=${query}`}>
              Get directions
            </a>
          </div>
          <iframe title="Pharmacy location map" loading="lazy"
            src={`https://www.google.com/maps?q=${encodeURIComponent(pharmacy.premisesAddress)}&output=embed`} />
        </div>
      </section>
    </>
  )
}
