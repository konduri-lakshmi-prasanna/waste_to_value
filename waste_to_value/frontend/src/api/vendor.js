import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

export async function registerVendor(name, email, password, shop_name, location, phone) {
  const res = await axios.post(`${API_BASE}/vendors/register`, null, {
    params: { name, email, password, shop_name, location, phone }
  })
  return res.data
}
