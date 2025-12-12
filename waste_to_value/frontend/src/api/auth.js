import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

export async function login(email, password) {
  const res = await axios.post(`${API_BASE}/auth/login`, { email, password })
  return res.data
}
