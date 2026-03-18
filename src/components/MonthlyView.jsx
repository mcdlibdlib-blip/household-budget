import { useState } from 'react'

const CATEGORY_EMOJI = {
  '식료품': '🛒', '외식': '🍽️', '배달': '🛵', '교통': '🚌',
  '쇼핑': '🛍️', '의료': '💊', '공과금': '📄', '기타': '📦'
}

export default function MonthlyView({ expenses, onEdit, onDelete }) {
  const [expandedId, setExpandedId] = useState(null)

  const sorted = [...expenses].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)

  const grouped = sorted.reduce((acc, e) => {
    const key = e.date
    if (!acc[key]) acc[key] = []
    acc[key].push(e)
    return acc
  }, {})

  const formatDate = (dateStr) => {
    const d = new Date(dateStr + 'T00:00:00')
    const days = ['일', '월', '화', '수', '목', '금', '토']
    return `${d.getMonth() + 1}월 ${d.getDate()}일 (${days[d.getDay()]})`
  }

  if (sorted.length === 0) {
    return <div className="empty-state">아직 지출 내역이 없습니다</div>
  }

  return (
    <div className="monthly-view">
      {Object.entries(grouped).map(([date, items]) => {
        const dayTotal = items.reduce((s, e) => s + e.amount, 0)
        return (
          <div key={date} className="date-group">
            <div className="date-header">
              <span>{formatDate(date)}</span>
              <span className="day-total">{dayTotal.toLocaleString()}원</span>
            </div>
            <div className="expense-list">
              {items.map(item => (
                <div
                  key={item.id}
                  className="expense-item"
                  onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                >
                  <div className="expense-main">
                    <span className="expense-emoji">{CATEGORY_EMOJI[item.category] || '📦'}</span>
                    <div className="expense-info">
                      <span className="expense-name">{item.name}</span>
                      <span className="expense-category">{item.category}</span>
                    </div>
                    <span className="expense-amount">{item.amount.toLocaleString()}원</span>
                  </div>
                  {expandedId === item.id && (
                    <div className="expense-actions">
                      <button className="btn-edit" onClick={(e) => { e.stopPropagation(); onEdit(item) }}>수정</button>
                      <button className="btn-delete" onClick={(e) => { e.stopPropagation(); onDelete(item.id) }}>삭제</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
