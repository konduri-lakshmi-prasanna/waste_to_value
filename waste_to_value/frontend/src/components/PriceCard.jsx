import React from 'react'

export default function PriceCard({ category, price }) {
  return (
    <div style={{ padding: 10, border: '1px solid #e5e7eb', borderRadius: 8 }}>
      <div><strong>{category}</strong></div>
      <div>Price/kg: {price}</div>
    </div>
  )
}
