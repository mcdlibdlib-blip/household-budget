export default function BudgetTracker({ expenses, budgets }) {
  const tracked = ['외식', '배달']

  return (
    <div className="budget-tracker">
      {tracked.map(cat => {
        const limit = budgets[cat] || 0
        if (limit <= 0) return null
        const spent = expenses
          .filter(e => e.category === cat)
          .reduce((s, e) => s + e.amount, 0)
        const percent = limit > 0 ? Math.min((spent / limit) * 100, 100) : 0
        const remaining = limit - spent
        const isOver = remaining < 0

        return (
          <div key={cat} className={`budget-card ${isOver ? 'over' : ''}`}>
            <div className="budget-header">
              <span className="budget-category">{cat === '외식' ? '🍽️' : '🛵'} {cat}</span>
              <span className="budget-numbers">
                {spent.toLocaleString()} / {limit.toLocaleString()}원
              </span>
            </div>
            <div className="budget-bar-bg">
              <div
                className={`budget-bar-fill ${isOver ? 'over' : percent > 80 ? 'warn' : ''}`}
                style={{ width: `${percent}%` }}
              />
            </div>
            <div className="budget-remaining">
              {isOver
                ? <span className="over-text">{Math.abs(remaining).toLocaleString()}원 초과!</span>
                : <span>{remaining.toLocaleString()}원 남음</span>
              }
            </div>
          </div>
        )
      })}
    </div>
  )
}
