import { useState } from 'react'

export default function AddExpense({ categories, onSave, onClose, currentMonth, initial }) {
  const today = new Date().toISOString().split('T')[0]
  const [name, setName] = useState(initial?.name || '')
  const [amount, setAmount] = useState(initial?.amount?.toString() || '')
  const [category, setCategory] = useState(initial?.category || categories[0])
  const [date, setDate] = useState(initial?.date || today)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !amount || Number(amount) <= 0) return
    onSave({
      ...(initial && { id: initial.id }),
      name: name.trim(),
      amount: Number(amount),
      category,
      date
    })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{initial ? '지출 수정' : '지출 추가'}</h2>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>날짜</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} />
          </div>
          <div className="form-group">
            <label>카테고리</label>
            <div className="category-grid">
              {categories.map(c => (
                <button
                  key={c}
                  type="button"
                  className={`category-chip ${category === c ? 'active' : ''}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="form-group">
            <label>내용</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="예: 점심 식사"
              autoFocus
            />
          </div>
          <div className="form-group">
            <label>금액 (원)</label>
            <input
              type="number"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="0"
              min="0"
            />
          </div>
          <button type="submit" className="btn-submit">
            {initial ? '수정 완료' : '추가하기'}
          </button>
        </form>
      </div>
    </div>
  )
}
