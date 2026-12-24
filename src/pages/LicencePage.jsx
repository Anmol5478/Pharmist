import { useOutletContext } from 'react-router-dom'

export default function LicencePage() {
  const { data } = useOutletContext()
  const p = data.pharmacy

  const rows = [
    ['Pharmacy name', p.name],
    ['Licence number', p.licenceNumber],
    ['Licence forms', p.licenceForms],
    ['Licence holder', p.licenceHolder],
    ['Premises address', p.premisesAddress],
    ['Phone', p.phone],
    ['Email', p.email],
    ['GSTIN', p.gstin],
    ['Hospital pharmacy', p.isHospitalPharmacy ? 'Yes' : 'No'],
    ['Last updated', p.lastUpdated],
  ]

  return (
    <>
      <div className="content-hero">
        <div className="container">
          <h1>Drug Licence Disclosure</h1>
          <p>Information published as required under UP FSDA / Drugs & Cosmetics Rules.</p>
        </div>
      </div>
      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="info-card table-wrap">
            <table>
              <tbody>
                {rows.map(([k, v]) => (
                  <tr key={k}>
                    <th style={{ width: '38%', background: '#f8fafc' }}>{k}</th>
                    <td style={{ fontWeight: 600 }}>{v || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: '1.25rem', fontSize: '0.85rem', color: '#64748b' }}>
            Always verify the latest official circulars from UPFSDA / FSDA UP for your district.
            This page is a public disclosure tool and does not replace the physical licence on premises.
          </p>
        </div>
      </section>
    </>
  )
}
