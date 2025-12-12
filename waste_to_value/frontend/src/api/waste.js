import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

export async function postWaste(user_id, category, estimated_weight) {
  const res = await axios.post(`${API_BASE}/waste/post`, null, {
    params: { user_id, category, weight: estimated_weight }
  })
  return res.data
}

export async function acceptWaste(waste_id, vendor_id) {
  const res = await axios.post(`${API_BASE}/waste/accept`, null, {
    params: { waste_id, vendor_id }
  })
  return res.data
}
