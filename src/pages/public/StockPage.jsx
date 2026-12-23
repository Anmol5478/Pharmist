import { useState, useMemo } from 'react'
import { usePharmacy } from '../../context/PharmacyContext'
import './PublicPages.css'

export default function StockPage() {
  const { data } = usePharmacy()
  const { stock, pharmacy } = data
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const filtered = useMemo(() => {
    let list = stock
    if (filter === 'in') list = list.filter((s) => s.inStock)
    if (filter === 'out') list = list.filter((s) => !s.inStock)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (s) =>
          s.brandName.toLowerCase().includes(q) ||
          s.genericName.toLowerCase().includes(q) ||
          s.manufacturer.toLowerCase().includes(q)
      )
    }
    return list
  }, [stock, search, filter])

  const showPrices = pharmacy.isHospitalPharmacy

  return (
    <div className="container">
      <div className="page-header">
        <h1>Medicine Stock</h1>
        <p>
          Weekly updated stock information. Last updated:{' '}
          <strong>{pharmacy.lastUpdated}</strong>
        </p>
      </div>

      <div className="stock-toolbar card">
        <input
          type="search"
          placeholder="Search by brand, generic name or manufacturer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="stock-search"
        />
        <div className="stock-filters">
          <button
            className={`btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter('all')}
          >
            All ({stock.length})
          </button>
          <button
            className={`btn btn-sm ${filter === 'in' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter('in')}
          >
            In Stock
          </button>
          <button
            className={`btn btn-sm ${filter === 'out' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter('out')}
          >
            Out of Stock
          </button>
        </div>
      </div>

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Brand Name</th>
              <th>Generic / Salt</th>
              <th>Manufacturer</th>
              <th>Pack / Strength</th>
              <th>Qty</th>
              <th>MRP (₹)</th>
              {showPrices && (
                <>
                  <th>PTR (₹)</th>
                  <th>PTC (₹)</th>
                </>
              )}
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={showPrices ? 9 : 7} style={{ textAlign: 'center' }}>
                  No medicines found.
                </td>
              </tr>
            ) : (
              filtered.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.brandName}</strong>
                    {item.batchNo && (
                      <div className="muted-sm">Batch: {item.batchNo}</div>
                    )}
                  </td>
                  <td>{item.genericName}</td>
                  <td>{item.manufacturer}</td>
                  <td>
                    {item.pack}
                    {item.strength && (
                      <div className="muted-sm">{item.strength}</div>
                    )}
                  </td>
                  <td>{item.quantity}</td>
                  <td>{Number(item.mrp).toFixed(2)}</td>
                  {showPrices && (
                    <>
                      <td>{Number(item.ptr).toFixed(2)}</td>
                      <td>{Number(item.ptc).toFixed(2)}</td>
                    </>
                  )}
                  <td>
                    {item.inStock ? (
                      <span className="badge badge-success">In Stock</span>
                    ) : (
                      <span className="badge badge-warn">Out of Stock</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showPrices && (
        <p className="price-note">
          <strong>PTR</strong> = Price to Retail (purchase price) ·{' '}
          <strong>PTC</strong> = Price to Consumer (sale price to patient).
          Required disclosure for hospital / in-patient pharmacies under UPFSDA.
        </p>
      )}
    </div>
  )
}
