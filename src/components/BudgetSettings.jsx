import { useState } from 'react'

export default function BudgetSettings({ budgets, onSave, onClose }) {
  const [eating, setEating] = useState(budgets['외식']?.toString() || '0')
  const [delivery, setDelivery] = useState(budgets['배달']?.toString() || '0')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({
      '외식': Number(eating) || 0,
      '배달': Number(delivery) || 0
    })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>한도 설정</h2>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>외식 한도 (원)</label>
            <input
              type="number"
              value={eating}
              onChange={e => setEating(e.target.value)}
              min="0"
              step="10000"
            />
          </div>
          <div className="form-group">
            <label>배달 한도 (원)</label>
            <input
              type="number"
              value={delivery}
              onChange={e => setDelivery(e.target.value)}
              min="0"
              step="10000"
            />
          </div>
          <button type="submit" className="btn-submit">저장</button>
        </form>
      </div>
    </div>
  )
}
