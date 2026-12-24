import { useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'

export default function StockPage() {
  const { data } = useOutletContext()
  const stock = data.stock || []
  const isHospital = data.pharmacy.isHospitalPharmacy
  const [q, setQ] = useState('')
  const [onlyIn, setOnlyIn] = useState(true)

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    return stock.filter((s) => {
      if (onlyIn && !s.inStock) return false
      if (!term) return true
      return (
        (s.brandName || '').toLowerCase().includes(term) ||
        (s.genericName || '').toLowerCase().includes(term) ||
        (s.manufacturer || '').toLowerCase().includes(term)
      )
    })
  }, [stock, q, onlyIn])

  return (
    <>
      <div className="content-hero">
        <div className="container">
          <h1>Medicine Stock</h1>
          <p>
            Weekly public stock list
            {data.settings?.weekly_stock_note ? ` — ${data.settings.weekly_stock_note}` : '.'}
          </p>
        </div>
      </div>
      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div
            style={{
              display: 'flex', gap: '0.85rem', flexWrap: 'wrap',
              marginBottom: '1.25rem', alignItems: 'center',
            }}
          >
            <input
              style={{ maxWidth: 320 }}
              placeholder="Search brand, generic or manufacturer…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 600, fontSize: '0.9rem', color: '#475569' }}>
              <input type="checkbox" checked={onlyIn} onChange={(e) => setOnlyIn(e.target.checked)} />
              In stock only
            </label>
            <span style={{ marginLeft: 'auto', fontSize: '0.85rem', color: '#64748b' }}>
              {filtered.length} item{filtered.length !== 1 ? 's' : ''}
            </span>
          </div>

          <div className="info-card table-wrap" style={{ padding: 0, overflow: 'hidden' }}>
            <table>
              <thead>
                <tr>
                  <th>Brand</th>
                  <th>Generic</th>
                  <th>Strength</th>
                  <th>Pack</th>
                  <th>Batch</th>
                  <th>Expiry</th>
                  <th>Qty</th>
                  <th>MRP</th>
                  {isHospital && <><th>PTR</th><th>PTC</th></>}
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={isHospital ? 11 : 9} style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
                      No items match your search.
                    </td>
                  </tr>
                )}
                {filtered.map((s) => (
                  <tr key={s.id}>
                    <td style={{ fontWeight: 600 }}>{s.brandName}</td>
                    <td>{s.genericName}</td>
                    <td>{s.strength}</td>
                    <td>{s.pack}</td>
                    <td>{s.batchNo}</td>
                    <td>{s.expiry}</td>
                    <td>{s.quantity}</td>
                    <td>{s.mrp != null ? `₹${Number(s.mrp).toFixed(2)}` : '—'}</td>
                    {isHospital && (
                      <>
                        <td>{s.ptr != null ? `₹${Number(s.ptr).toFixed(2)}` : '—'}</td>
                        <td>{s.ptc != null ? `₹${Number(s.ptc).toFixed(2)}` : '—'}</td>
                      </>
                    )}
                    <td>
                      <span className={`badge ${s.inStock ? 'badge-ok' : 'badge-off'}`}>
                        {s.inStock ? 'In stock' : 'Out'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
