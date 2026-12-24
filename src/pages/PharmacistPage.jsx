import { useOutletContext } from 'react-router-dom'

export default function PharmacistPage() {
  const { data } = useOutletContext()
  const list = data.pharmacists || []

  return (
    <>
      <div className="content-hero">
        <div className="container">
          <h1>Registered Pharmacist</h1>
          <p>Qualified professionals responsible for dispensing and patient counselling.</p>
        </div>
      </div>
      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="feature-grid">
            {list.length === 0 && (
              <p style={{ color: '#64748b' }}>No pharmacist details published yet.</p>
            )}
            {list.map((ph) => (
              <div key={ph.id} className="feature-card" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
                {ph.photo_url ? (
                  <img
                    src={ph.photo_url}
                    alt={ph.name}
                    style={{
                      width: 112, height: 112, borderRadius: '50%',
                      objectFit: 'cover', margin: '0 auto 1rem',
                      border: '3px solid #ccfbf1',
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: 112, height: 112, borderRadius: '50%',
                      background: 'linear-gradient(135deg,#ccfbf1,#99f6e4)',
                      display: 'grid', placeItems: 'center', margin: '0 auto 1rem',
                      fontSize: '2.5rem',
                    }}
                  >
                    👤
                  </div>
                )}
                <h3 style={{ fontSize: '1.2rem' }}>{ph.name}</h3>
                <p style={{ color: '#64748b', marginTop: '0.35rem' }}>
                  {ph.qualification || 'Registered Pharmacist'}
                </p>
                <p style={{ marginTop: '0.75rem', fontSize: '0.9rem' }}>
                  <span className="badge badge-info">Reg. {ph.registration_number || '—'}</span>
                </p>
                {ph.is_primary ? (
                  <p style={{ marginTop: '0.75rem' }}>
                    <span className="badge badge-ok">Primary pharmacist</span>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
