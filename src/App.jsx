import { Routes, Route, Navigate } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import HomePage from './pages/HomePage'
import LicencePage from './pages/LicencePage'
import PharmacistPage from './pages/PharmacistPage'
import StockPage from './pages/StockPage'
import DirectoryPage from './pages/DirectoryPage'

/**
 * CLIENT APP – public pharmacy websites only
 * URL: /:slug  → pharmacy site home
 *      /:slug/licence | /pharmacist | /stock
 * Directory (optional): /
 */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<DirectoryPage />} />
      <Route path="/:slug" element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="licence" element={<LicencePage />} />
        <Route path="pharmacist" element={<PharmacistPage />} />
        <Route path="stock" element={<StockPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
