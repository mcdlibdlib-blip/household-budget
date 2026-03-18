import { useState, useEffect } from 'react'
import MonthlyView from './components/MonthlyView'
import AddExpense from './components/AddExpense'
import BudgetTracker from './components/BudgetTracker'
import BudgetSettings from './components/BudgetSettings'
import './App.css'

const CATEGORIES = ['식료품', '외식', '배달', '교통', '쇼핑', '의료', '공과금', '기타']

function load(key, fallback) {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch { return fallback }
}

export default function App() {
  const [expenses, setExpenses] = useState(() => load('expenses', []))
  const [budgets, setBudgets] = useState(() => load('budgets', { '외식': 200000, '배달': 150000 }))
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  })
  const [showAdd, setShowAdd] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [editingExpense, setEditingExpense] = useState(null)

  useEffect(() => { localStorage.setItem('expenses', JSON.stringify(expenses)) }, [expenses])
  useEffect(() => { localStorage.setItem('budgets', JSON.stringify(budgets)) }, [budgets])

  const monthlyExpenses = expenses.filter(e => e.date.startsWith(currentMonth))

  const addExpense = (expense) => {
    setExpenses(prev => [...prev, { ...expense, id: Date.now() }])
    setShowAdd(false)
  }

  const updateExpense = (updated) => {
    setExpenses(prev => prev.map(e => e.id === updated.id ? updated : e))
    setEditingExpense(null)
  }

  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(e => e.id !== id))
  }

  const changeMonth = (delta) => {
    const [y, m] = currentMonth.split('-').map(Number)
    const d = new Date(y, m - 1 + delta, 1)
    setCurrentMonth(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`)
  }

  const monthLabel = (() => {
    const [y, m] = currentMonth.split('-')
    return `${y}년 ${parseInt(m)}월`
  })()

  const totalAmount = monthlyExpenses.reduce((s, e) => s + e.amount, 0)

  return (
    <div className="app">
      <header className="app-header">
        <h1>가계부</h1>
        <button className="settings-btn" onClick={() => setShowSettings(true)}>설정</button>
      </header>

      <div className="month-nav">
        <button onClick={() => changeMonth(-1)} className="month-btn">&larr;</button>
        <span className="month-label">{monthLabel}</span>
        <button onClick={() => changeMonth(1)} className="month-btn">&rarr;</button>
      </div>

      <div className="total-card">
        <span className="total-label">이번 달 총 지출</span>
        <span className="total-amount">{totalAmount.toLocaleString()}원</span>
      </div>

      <BudgetTracker expenses={monthlyExpenses} budgets={budgets} />

      <MonthlyView
        expenses={monthlyExpenses}
        onEdit={setEditingExpense}
        onDelete={deleteExpense}
      />

      <div className="fab-container">
        <button className="fab" onClick={() => setShowAdd(true)}>+</button>
      </div>

      {showAdd && (
        <AddExpense
          categories={CATEGORIES}
          onSave={addExpense}
          onClose={() => setShowAdd(false)}
          currentMonth={currentMonth}
        />
      )}

      {editingExpense && (
        <AddExpense
          categories={CATEGORIES}
          onSave={updateExpense}
          onClose={() => setEditingExpense(null)}
          currentMonth={currentMonth}
          initial={editingExpense}
        />
      )}

      {showSettings && (
        <BudgetSettings
          budgets={budgets}
          onSave={(b) => { setBudgets(b); setShowSettings(false) }}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  )
}
