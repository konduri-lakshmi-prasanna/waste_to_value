import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { login as apiLogin } from '../api/auth'
import AuthContext from '../context/AuthContext'

export default function LoginUser() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      const data = await apiLogin(email, password)
      login({ access_token: data.access_token, role: data.role, user_id: data.user_id })
      setMsg('Login success')
      // redirect based on role
      if (data.role === 'vendor') navigate('/vendor-dashboard')
      else if (data.role === 'admin') navigate('/admin-dashboard')
      else navigate('/sell')
    } catch (err) {
      console.error(err)
      setMsg('Login failed')
    }
  }

  return (
    <div className="container" style={{ maxWidth: 420 }}>
      <h2>Seller Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <div className="form-row">
          <button type="submit" style={{ background: '#0b5ed7', color: 'white' }}>Login</button>
        </div>
        <div>{msg}</div>
      </form>
    </div>
  )
}
