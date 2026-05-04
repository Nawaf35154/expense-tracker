import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import { CATEGORY_COLORS, CATEGORIES } from './mockData'
import StatCard       from './components/StatCard'
import AddExpenseForm from './components/AddExpenseForm'
import SpendingChart  from './components/SpendingChart'
import ExpenseList    from './components/ExpenseList'
import styles from './App.module.css'

export default function App() {
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)

  // Fetch all expenses from Supabase when the app loads
  useEffect(() => {
    fetchExpenses()
  }, [])

  async function fetchExpenses() {
    setLoading(true)
    const { data, error } = await supabase
      .from('expenses')
      .select('*')
      .order('date', { ascending: false })

    if (error) {
      setError(error.message)
    } else {
      setExpenses(data)
    }
    setLoading(false)
  }

  // Save new expense to Supabase
  async function handleAdd(newExpense) {
    const { data, error } = await supabase
      .from('expenses')
      .insert([newExpense])
      .select()

    if (error) {
      alert('Error adding expense: ' + error.message)
    } else {
      setExpenses(prev => [data[0], ...prev])
    }
  }

  // Delete expense from Supabase
  async function handleDelete(id) {
    const { error } = await supabase
      .from('expenses')
      .delete()
      .eq('id', id)

    if (error) {
      alert('Error deleting expense: ' + error.message)
    } else {
      setExpenses(prev => prev.filter(e => e.id !== id))
    }
  }

  // Derived stats
  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0)
  const thisMonth = expenses.filter(e => {
    const d = new Date(e.date)
    const now = new Date()
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
  }).reduce((sum, e) => sum + Number(e.amount), 0)

  const topCat = (() => {
    const totals = {}
    expenses.forEach(e => { totals[e.category] = (totals[e.category] || 0) + Number(e.amount) })
    return Object.entries(totals).sort((a,b) => b[1]-a[1])[0]?.[0] || '—'
  })()

  return (
    <div className={styles.page}>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div>
            <h1 className={styles.logo}>Trackr</h1>
            <p className={styles.tagline}>Your personal expense dashboard</p>
          </div>
          <div className={styles.phaseBadge}>Phase 2 · Supabase connected</div>
        </div>
      </header>

      <main className={styles.main}>

        {error && (
          <div style={{ background: '#fdf0ef', border: '1px solid #f5c0bc', borderRadius: 8, padding: '12px 16px', color: '#c0392b', fontSize: 14 }}>
            ⚠️ Database error: {error}
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-3)' }}>
            Loading your expenses...
          </div>
        ) : (
          <>
            <section className={styles.statsRow}>
              <StatCard
                label="Total spent"
                value={`₹${total.toLocaleString('en-IN')}`}
                sub={`${expenses.length} expenses`}
                accent
              />
              <StatCard label="This month" value={`₹${thisMonth.toLocaleString('en-IN')}`} />
              <StatCard label="Top category" value={topCat} />
              <StatCard
                label="Average expense"
                value={expenses.length ? `₹${Math.round(total / expenses.length).toLocaleString('en-IN')}` : '—'}
              />
            </section>

            <section className={styles.twoCol}>
              <AddExpenseForm onAdd={handleAdd} />
              <SpendingChart expenses={expenses} />
            </section>

            <ExpenseList expenses={expenses} onDelete={handleDelete} />
          </>
        )}

      </main>

      <footer className={styles.footer}>
        <p>Built with React + Supabase · Phase 2 complete ✓ — Next: deploy on Vercel</p>
      </footer>

    </div>
  )
}