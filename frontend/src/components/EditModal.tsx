import { useState, FormEvent, useEffect } from 'react'
import { Expense, ExpenseInput, CATEGORIES, Category } from '../types'

interface EditModalProps {
  expense: Expense
  onClose: () => void
  onSave: (id: number, expense: Partial<ExpenseInput>) => Promise<void>
}

function EditModal({ expense, onClose, onSave }: EditModalProps) {
  const [item, setItem] = useState(expense.item)
  const [amount, setAmount] = useState(expense.amount.toString())
  const [category, setCategory] = useState<Category>(expense.category as Category)
  const [date, setDate] = useState(expense.date)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    // Update form when expense prop changes
    setItem(expense.item)
    setAmount(expense.amount.toString())
    setCategory(expense.category as Category)
    setDate(expense.date)
  }, [expense])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!item.trim() || !amount || !category || !date) {
      alert('Please fill in all fields')
      return
    }

    const amountNum = parseFloat(amount)
    if (isNaN(amountNum) || amountNum <= 0) {
      alert('Please enter a valid amount')
      return
    }

    try {
      setSubmitting(true)
      await onSave(expense.id, {
        item: item.trim(),
        amount: amountNum,
        category,
        date,
      })
    } catch (err) {
      // Error handled by parent
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Edit Expense</h2>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="expense-form">
          <div className="form-group">
            <label htmlFor="edit-item">Item</label>
            <input
              type="text"
              id="edit-item"
              value={item}
              onChange={(e) => setItem(e.target.value)}
              required
              disabled={submitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="edit-amount">Amount ($)</label>
            <input
              type="number"
              id="edit-amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              step="0.01"
              min="0.01"
              required
              disabled={submitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="edit-category">Category</label>
            <select
              id="edit-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              required
              disabled={submitting}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="edit-date">Date</label>
            <input
              type="date"
              id="edit-date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              disabled={submitting}
            />
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditModal
