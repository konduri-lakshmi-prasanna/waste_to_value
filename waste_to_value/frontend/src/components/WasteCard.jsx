import React from 'react'

export default function WasteCard({ waste, onAccept }) {
  return (
    <div style={{ border: '1px solid #e5e7eb', padding: 12, borderRadius: 8 }}>
      <div><strong>Category:</strong> {waste.category}</div>
      <div><strong>Estimated weight:</strong> {waste.estimated_weight} kg</div>
      <div><strong>Price/kg:</strong> {waste.price_per_kg || 'N/A'}</div>
      <div><strong>Status:</strong> {waste.status}</div>
      {onAccept && (
        <div style={{ marginTop: 8 }}>
          <button onClick={() => onAccept(waste.id)} style={{ background: '#10b981', color: 'white' }}>
            Accept
          </button>
        </div>
      )}
    </div>
  )
}
