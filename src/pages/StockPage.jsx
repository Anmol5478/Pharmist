import { useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'

export default function StockPage() {
  const { data } = useOutletContext()
  const stock = data.stock || []
  const isHospital = data.pharmacy.isHospitalPharmacy
  const [q, setQ] = useState('')
  const [onlyIn, setOnlyIn] = useState(false)

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    return stock.filter((s) => {
      const inStock = s.inStock !== false && (s.quantity == null || Number(s.quantity) > 0)
      if (onlyIn && !inStock) return false
      if (!term) return true
      return (
        (s.brandName || s.brand_name || '').toLowerCase().includes(term) ||
        (s.genericName || s.generic_name || '').toLowerCase().includes(term) ||
        (s.manufacturer || '').toLowerCase().includes(term)
      )
    })
  }, [stock, q, onlyIn])

  return (
    <section className="section" style={{ paddingTop: '1.75rem' }}>
      <div className="container">
        <h1 style={{ margin: '0 0 0.35rem', fontSize: '1.6rem', fontWeight: 800 }}>Medicine Stock</h1>
        <p className="muted" style={{ marginBottom: '1.25rem' }}>
          Weekly public stock list
          {data.settings?.weeklyStockNote || data.settings?.weekly_stock_note
            ? ` — ${data.settings.weeklyStockNote || data.settings.weekly_stock_note}`
            : '.'}{' '}
          Last updated: {data.pharmacy.lastUpdated || '—'}
        </p>

        <div className="toolbar" style={{ marginBottom: '1rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <input
            style={{ maxWidth: 340, flex: 1, padding: '0.6rem 0.85rem', borderRadius: 10, border: '1.5px solid #e2e8f0' }}
            placeholder="Search medicine by name…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, fontSize: '0.9rem' }}>
            <input type="checkbox" checked={onlyIn} onChange={(e) => setOnlyIn(e.target.checked)} />
            In stock only
          </label>
        </div>

        <div className="stock-table-wrap">
          <table className="stock-table">
            <thead>
              <tr>
                <th>Brand</th>
                <th>Generic</th>
                <th>Manufacturer</th>
                <th>Pack</th>
                <th>Expiry</th>
                <th>Qty</th>
                <th>MRP</th>
                {isHospital && (
                  <>
                    <th>PTR</th>
                    <th>PTC</th>
                  </>
                )}
                <th>Availability</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={isHospital ? 10 : 8} style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
                    No items match your search.
                  </td>
                </tr>
              )}
              {filtered.map((s) => {
                const inStock = s.inStock !== false && (s.quantity == null || Number(s.quantity) > 0)
                return (
                  <tr key={s.id}>
                    <td>
                      <strong>{s.brandName || s.brand_name}</strong>
                    </td>
                    <td>{s.genericName || s.generic_name || '—'}</td>
                    <td>{s.manufacturer || '—'}</td>
                    <td>{s.pack || '—'}</td>
                    <td>{s.expiry || '—'}</td>
                    <td>{s.quantity != null ? s.quantity : '—'}</td>
                    <td>{s.mrp != null ? `₹${Number(s.mrp).toFixed(2)}` : '—'}</td>
                    {isHospital && (
                      <>
                        <td>{s.ptr != null ? `₹${Number(s.ptr).toFixed(2)}` : '—'}</td>
                        <td>{s.ptc != null ? `₹${Number(s.ptc).toFixed(2)}` : '—'}</td>
                      </>
                    )}
                    <td>
                      {inStock ? (
                        <span className="avail ok">● In Stock</span>
                      ) : (
                        <span className="avail no">● Out of Stock</span>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
