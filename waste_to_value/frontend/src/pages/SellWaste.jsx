import React, { useState, useContext } from 'react'
import { postWaste } from '../api/waste'
import AuthContext from '../context/AuthContext'

const categories = [
  'Plastic', 'Paper', 'Metals', 'Aluminum', 'Glass', 'E-waste', 'Textiles', 'Construction'
]

export default function SellWaste() {
  const { auth } = useContext(AuthContext)
  const [category, setCategory] = useState(categories[0])
  const [weight, setWeight] = useState('')
  const [msg, setMsg] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!auth.user_id) {
      setMsg('Please login as seller first')
      return
    }
    try {
      await postWaste(Number(auth.user_id), category, Number(weight))
      setMsg('Waste posted successfully')
      setWeight('')
    } catch (err) {
      console.error(err)
      setMsg('Failed to post')
    }
  }

  return (
    <div className="container" style={{ maxWidth: 640 }}>
      <h2>Sell Waste</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Category</label>
          <select value={category} onChange={e => setCategory(e.target.value)}>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div className="form-row">
          <label>Estimated weight (kg)</label>
          <input value={weight} onChange={e => setWeight(e.target.value)} placeholder="e.g., 2.5" />
        </div>

        <div className="form-row">
          <button type="submit" style={{ background: '#0b5ed7', color: 'white' }}>Post Waste</button>
        </div>
        <div>{msg}</div>
      </form>
    </div>
  )
}
