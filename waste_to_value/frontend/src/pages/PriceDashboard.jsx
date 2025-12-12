import React, { useState, useEffect } from 'react'
import { updatePrice, adminUpdatePrice } from '../api/pricing'
import axios from 'axios'
import PriceCard from '../components/PriceCard'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

export default function PriceDashboard() {
  const [category, setCategory] = useState('Plastic')
  const [price, setPrice] = useState('')
  const [prices, setPrices] = useState([])

  async function handleUpdate(e) {
    e.preventDefault()
    try {
      await adminUpdatePrice(category, Number(price))
      setPrice('')
      fetchPrices()
      alert('Price updated')
    } catch (err) {
      console.error(err)
      alert('Failed to update')
    }
  }

  function fetchPrices() {
    axios.get(`${API_BASE}/pricing/list`).then(res => {
      setPrices(res.data || [])
    }).catch(err => {
      console.error(err)
    })
  }

  useEffect(() => {
    fetchPrices()
  }, [])

  return (
    <div>
      <div style={{ maxWidth: 480 }}>
        <h3>Update Price</h3>
        <form onSubmit={handleUpdate}>
          <div className="form-row">
            <label>Category</label>
            <input value={category} onChange={e => setCategory(e.target.value)} />
          </div>
          <div className="form-row">
            <label>Price per kg</label>
            <input value={price} onChange={e => setPrice(e.target.value)} />
          </div>
          <div className="form-row">
            <button style={{ background: '#0b5ed7', color: 'white' }} type="submit">Update</button>
          </div>
        </form>
      </div>

      <div style={{ marginTop: 20 }}>
        <h3>Current Prices</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
          {prices.map(p => (
            <PriceCard key={p.id} category={p.category} price={p.price_per_kg} />
          ))}
        </div>
      </div>
    </div>
  )
}
