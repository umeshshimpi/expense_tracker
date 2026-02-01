import { useState, useEffect } from 'react'
import './App.css'
import { api } from './api'
import { Expense, ExpenseInput, Category, CATEGORIES } from './types'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import EditModal from './components/EditModal'
import StatsPanel from './components/StatsPanel'

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [total, setTotal] = useState<number>(0)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null)
  const [filterCategory, setFilterCategory] = useState<string>('')

  // Load expenses on mount
  useEffect(() => {
    loadExpenses()
  }, [filterCategory])

  const loadExpenses = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await api.getExpenses(filterCategory || undefined)
      setExpenses(data.expenses)
      setTotal(data.total)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load expenses')
    } finally {
      setLoading(false)
    }
  }

  const handleAddExpense = async (expense: ExpenseInput) => {
    try {
      await api.createExpense(expense)
      await loadExpenses()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add expense')
      throw err
    }
  }

  const handleUpdateExpense = async (id: number, expense: Partial<ExpenseInput>) => {
    try {
      await api.updateExpense(id, expense)
      await loadExpenses()
      setEditingExpense(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update expense')
      throw err
    }
  }

  const handleDeleteExpense = async (id: number) => {
    if (!confirm('Are you sure you want to delete this expense?')) {
      return
    }

    try {
      await api.deleteExpense(id)
      await loadExpenses()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete expense')
    }
  }

  const handleEditClick = (expense: Expense) => {
    setEditingExpense(expense)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>💰 Expense Tracker</h1>
        <p>Track your expenses and manage your budget</p>
      </header>

      {error && (
        <div className="error-banner">
          <span>⚠️ {error}</span>
          <button onClick={() => setError(null)}>✕</button>
        </div>
      )}

      <div className="app-container">
        <div className="main-section">
          <ExpenseForm onSubmit={handleAddExpense} />

          <div className="filter-section">
            <label htmlFor="category-filter">Filter by category:</label>
            <select
              id="category-filter"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <ExpenseList
            expenses={expenses}
            loading={loading}
            total={total}
            onEdit={handleEditClick}
            onDelete={handleDeleteExpense}
          />
        </div>

        <aside className="sidebar">
          <StatsPanel />
        </aside>
      </div>

      {editingExpense && (
        <EditModal
          expense={editingExpense}
          onClose={() => setEditingExpense(null)}
          onSave={handleUpdateExpense}
        />
      )}
    </div>
  )
}

export default App
