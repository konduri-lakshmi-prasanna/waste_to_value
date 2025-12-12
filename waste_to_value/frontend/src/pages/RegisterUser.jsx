import React, { useState } from 'react'
import { registerUser } from '../api/user'
import { useNavigate } from 'react-router-dom'

export default function RegisterUser() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await registerUser(name, email, password)
      setMsg('Registered successfully. Please login.')
      setTimeout(() => navigate('/login-user'), 600)
    } catch (err) {
      console.error(err)
      setMsg('Registration failed')
    }
  }

  return (
    <div className="container" style={{ maxWidth: 480 }}>
      <h2>Seller Registration</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row"><label>Name</label><input value={name} onChange={e => setName(e.target.value)} /></div>
        <div className="form-row"><label>Email</label><input value={email} onChange={e => setEmail(e.target.value)} /></div>
        <div className="form-row"><label>Password</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} /></div>
        <div className="form-row"><button type="submit" style={{ background: '#0b5ed7', color: 'white' }}>Register</button></div>
        <div>{msg}</div>
      </form>
    </div>
  )
}
