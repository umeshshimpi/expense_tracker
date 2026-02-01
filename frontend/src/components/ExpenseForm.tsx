import { useState, FormEvent } from 'react'
import { ExpenseInput, CATEGORIES, Category } from '../types'

interface ExpenseFormProps {
  onSubmit: (expense: ExpenseInput) => Promise<void>
}

function ExpenseForm({ onSubmit }: ExpenseFormProps) {
  const [item, setItem] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState<Category>('Food')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [submitting, setSubmitting] = useState(false)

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
      await onSubmit({
        item: item.trim(),
        amount: amountNum,
        category,
        date,
      })

      // Reset form
      setItem('')
      setAmount('')
      setCategory('Food')
      setDate(new Date().toISOString().split('T')[0])
    } catch (err) {
      // Error handled by parent
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="expense-form-section">
      <h2>Add New Expense</h2>
      <form onSubmit={handleSubmit} className="expense-form">
        <div className="form-group">
          <label htmlFor="item">Item</label>
          <input
            type="text"
            id="item"
            value={item}
            onChange={(e) => setItem(e.target.value)}
            placeholder="What did you spend on?"
            required
            disabled={submitting}
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount ($)</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            step="0.01"
            min="0.01"
            required
            disabled={submitting}
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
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
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            disabled={submitting}
          />
        </div>

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? 'Adding...' : 'Add Expense'}
        </button>
      </form>
    </div>
  )
}

export default ExpenseForm
