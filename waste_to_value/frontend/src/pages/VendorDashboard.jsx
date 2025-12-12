import React, { useEffect, useState, useContext } from 'react'
import { acceptWaste } from '../api/waste'
import AuthContext from '../context/AuthContext'
import WasteCard from '../components/WasteCard'
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

export default function VendorDashboard() {
  const { auth } = useContext(AuthContext)
  const [listings, setListings] = useState([])

  useEffect(() => {
    // Simple: fetch all waste listings (filtering should be done in backend)
    axios.get(`${API_BASE}/waste/list`).then(res => {
      setListings(res.data || [])
    }).catch(err => {
      console.error(err)
    })
  }, [])

  async function handleAccept(wasteId) {
    if (!auth.user_id) return alert('Please login as vendor')
    try {
      await acceptWaste(wasteId, Number(auth.user_id))
      alert('Accepted — vendor will visit to verify weight')
      // refresh list
      setListings(listings.map(w => w.id === wasteId ? { ...w, status: 'accepted' } : w))
    } catch (err) {
      console.error(err)
      alert('Failed to accept')
    }
  }

  return (
    <div className="container">
      <h2>Vendor Dashboard</h2>
      <div style={{ display: 'grid', gap: 12 }}>
        {listings.length === 0 && <div>No listings found</div>}
        {listings.map(w => (
          <WasteCard key={w.id} waste={w} onAccept={handleAccept} />
        ))}
      </div>
    </div>
  )
}
