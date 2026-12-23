import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom'
import { usePharmacy } from '../context/PharmacyContext'
import './AdminLayout.css'

export default function AdminLayout() {
  const { data, logout } = usePharmacy()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="sidebar-brand">
          <span className="brand-icon">+</span>
          <div>
            <strong>Admin Portal</strong>
            <span>{data.pharmacy.name}</span>
          </div>
        </div>
        <nav className="sidebar-nav">
          <NavLink to="/admin" end>
            Dashboard
          </NavLink>
          <NavLink to="/admin/pharmacy">Pharmacy Details</NavLink>
          <NavLink to="/admin/pharmacist">Pharmacist</NavLink>
          <NavLink to="/admin/stock">Medicine Stock</NavLink>
          <NavLink to="/admin/settings">Settings</NavLink>
        </nav>
        <div className="sidebar-footer">
          <Link to="/" className="btn btn-outline btn-sm" target="_blank">
            View Public Site
          </Link>
          <button className="btn btn-danger btn-sm" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>
      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  )
}
