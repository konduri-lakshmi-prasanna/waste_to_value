import React, { useState } from 'react'
import { registerVendor } from '../api/vendor'
import { useNavigate } from 'react-router-dom'

export default function RegisterVendor() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [shop_name, setShopName] = useState('')
  const [location, setLocation] = useState('')
  const [phone, setPhone] = useState('')
  const [msg, setMsg] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await registerVendor(name, email, password, shop_name, location, phone)
      setMsg('Vendor registered. Please login.')
      setTimeout(() => navigate('/login-vendor'), 600)
    } catch (err) {
      console.error(err)
      setMsg('Registration failed')
    }
  }

  return (
    <div className="container" style={{ maxWidth: 640 }}>
      <h2>Vendor Registration</h2>
      <form onSubmit={handleSubmit}>
        <div className="grid">
          <div className="form-row"><label>Name</label><input value={name} onChange={e => setName(e.target.value)} /></div>
          <div className="form-row"><label>Email</label><input value={email} onChange={e => setEmail(e.target.value)} /></div>
          <div className="form-row"><label>Password</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} /></div>
          <div className="form-row"><label>Shop Name</label><input value={shop_name} onChange={e => setShopName(e.target.value)} /></div>
          <div className="form-row"><label>Location</label><input value={location} onChange={e => setLocation(e.target.value)} /></div>
          <div className="form-row"><label>Phone</label><input value={phone} onChange={e => setPhone(e.target.value)} /></div>
        </div>
        <div style={{ marginTop: 12 }}>
          <button type="submit" style={{ background: '#0b5ed7', color: 'white' }}>Register Vendor</button>
        </div>
        <div style={{ marginTop: 8 }}>{msg}</div>
      </form>
    </div>
  )
}
