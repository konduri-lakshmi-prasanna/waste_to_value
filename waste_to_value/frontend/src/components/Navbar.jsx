import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthContext from '../context/AuthContext'

export default function Navbar() {
  const { auth, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login-user')
  }

  return (
    <header className="navbar">
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <strong>Waste-to-Value</strong>
        <Link style={{ color: 'white' }} to="/sell">Sell</Link>
        <Link style={{ color: 'white' }} to="/vendor-dashboard">Vendor</Link>
        <Link style={{ color: 'white' }} to="/admin-dashboard">Admin</Link>
      </div>

      <div>
        {auth.token ? (
          <div className="flex">
            <div style={{ color: 'white' }}>Role: {auth.role}</div>
            <button onClick={handleLogout} style={{ background: '#ef4444', color: 'white' }}>Logout</button>
          </div>
        ) : (
          <div className="flex">
            <Link style={{ color: 'white' }} to="/login-user">Login</Link>
            <Link style={{ color: 'white' }} to="/register-user">Register</Link>
          </div>
        )}
      </div>
    </header>
  )
}
