import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import LoginUser from './pages/LoginUser'
import LoginVendor from './pages/LoginVendor'
import LoginAdmin from './pages/LoginAdmin'
import RegisterUser from './pages/RegisterUser'
import RegisterVendor from './pages/RegisterVendor'
import SellWaste from './pages/SellWaste'
import VendorDashboard from './pages/VendorDashboard'
import AdminDashboard from './pages/AdminDashboard'
import PriceDashboard from './pages/PriceDashboard'
import { AuthProvider } from './context/AuthContext'

export default function App() {
  return (
    <AuthProvider>
      <div>
        <Navbar />
        <main style={{ padding: 20 }}>
          <Routes>
            <Route path="/" element={<Navigate to="/login-user" replace />} />
            <Route path="/login-user" element={<LoginUser />} />
            <Route path="/login-vendor" element={<LoginVendor />} />
            <Route path="/login-admin" element={<LoginAdmin />} />
            <Route path="/register-user" element={<RegisterUser />} />
            <Route path="/register-vendor" element={<RegisterVendor />} />
            <Route path="/sell" element={<SellWaste />} />
            <Route path="/vendor-dashboard" element={<VendorDashboard />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/price-dashboard" element={<PriceDashboard />} />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  )
}
