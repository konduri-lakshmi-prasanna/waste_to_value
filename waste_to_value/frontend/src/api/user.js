import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

export async function registerUser(name, email, password) {
  const res = await axios.post(`${API_BASE}/users/register`, null, {
    params: { name, email, password }
  })
  return res.data
}
