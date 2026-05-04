import { useState } from 'react'
import { CATEGORIES } from '../mockData'
import styles from './AddExpenseForm.module.css'

// This form lets the user type in a new expense and add it to the list.
// In Phase 1 it only updates local state (no database yet).
// In Phase 3 we will connect it to Supabase so the data is saved permanently.

export default function AddExpenseForm({ onAdd }) {
  // useState lets us track what the user is typing
  const [description, setDescription] = useState('')
  const [amount, setAmount]           = useState('')
  const [category, setCategory]       = useState('Food')
  const [date, setDate]               = useState(new Date().toISOString().split('T')[0])
  const [loading, setLoading]         = useState(false)

  function handleSubmit(e) {
    e.preventDefault() // stops the page from refreshing

    if (!description || !amount) return // don't submit if fields are empty

    setLoading(true)

    // Build the new expense object
    const newExpense = {
  description,
  amount: parseFloat(amount),
  category,
  date,
}
     

    // Call the function passed from the parent (App.jsx) to add this expense
    onAdd(newExpense)

    // Clear the form so the user can add another
    setDescription('')
    setAmount('')
    setCategory('Food')
    setLoading(false)
  }

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Add expense</h2>
      <form onSubmit={handleSubmit} className={styles.form}>

        <div className={styles.field}>
          <label className={styles.label}>Description</label>
          <input
            type="text"
            placeholder="e.g. Grocery shopping"
            value={description}
            onChange={e => setDescription(e.target.value)}
            className={styles.input}
            required
          />
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label className={styles.label}>Amount (₹)</label>
            <input
              type="number"
              placeholder="0"
              min="0"
              step="0.01"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              className={styles.input}
              required
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Date</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className={styles.input}
            />
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Category</label>
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className={styles.select}
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <button type="submit" className={styles.btn} disabled={loading}>
          {loading ? 'Adding…' : '+ Add expense'}
        </button>

      </form>
    </div>
  )
}
