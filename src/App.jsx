import { Routes, Route, Navigate } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import AdminLayout from './layouts/AdminLayout'
import HomePage from './pages/public/HomePage'
import LicencePage from './pages/public/LicencePage'
import PharmacistPage from './pages/public/PharmacistPage'
import StockPage from './pages/public/StockPage'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminPharmacy from './pages/admin/AdminPharmacy'
import AdminPharmacist from './pages/admin/AdminPharmacist'
import AdminStock from './pages/admin/AdminStock'
import AdminSettings from './pages/admin/AdminSettings'
import { usePharmacy } from './context/PharmacyContext'

function ProtectedRoute({ children }) {
  const { isAuthenticated } = usePharmacy()
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      {/* Public Pharmacy Website */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/licence" element={<LicencePage />} />
        <Route path="/pharmacist" element={<PharmacistPage />} />
        <Route path="/stock" element={<StockPage />} />
      </Route>

      {/* Admin Portal */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="pharmacy" element={<AdminPharmacy />} />
        <Route path="pharmacist" element={<AdminPharmacist />} />
        <Route path="stock" element={<AdminStock />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
