import { Expense } from '../types'

interface ExpenseListProps {
  expenses: Expense[]
  loading: boolean
  total: number
  onEdit: (expense: Expense) => void
  onDelete: (id: number) => void
}

function ExpenseList({ expenses, loading, total, onEdit, onDelete }: ExpenseListProps) {
  if (loading) {
    return (
      <div className="expenses-section">
        <h2>Your Expenses</h2>
        <div className="loading">Loading expenses...</div>
      </div>
    )
  }

  return (
    <div className="expenses-section">
      <div className="expenses-header">
        <h2>Your Expenses</h2>
        <div className="total-amount">
          Total: <strong>${total.toFixed(2)}</strong>
        </div>
      </div>

      {expenses.length === 0 ? (
        <div className="empty-state">
          <p>No expenses yet. Add your first expense above!</p>
        </div>
      ) : (
        <div className="expenses-list">
          {expenses.map((expense) => (
            <div key={expense.id} className="expense-item">
              <div className="expense-info">
                <h3>{expense.item}</h3>
                <div className="expense-meta">
                  <span className={`category-badge category-${expense.category.toLowerCase()}`}>
                    {expense.category}
                  </span>
                  <span className="expense-date">{expense.date}</span>
                </div>
              </div>

              <div className="expense-amount">
                ${expense.amount.toFixed(2)}
              </div>

              <div className="expense-actions">
                <button
                  className="btn-edit"
                  onClick={() => onEdit(expense)}
                  title="Edit expense"
                >
                  ✏️
                </button>
                <button
                  className="btn-delete"
                  onClick={() => onDelete(expense.id)}
                  title="Delete expense"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ExpenseList
