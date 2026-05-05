import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import StatCard       from './components/StatCard'
import AddExpenseForm from './components/AddExpenseForm'
import SpendingChart  from './components/SpendingChart'
import ExpenseList    from './components/ExpenseList'
import styles from './App.module.css'

export default function App() {
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)

  useEffect(() => { fetchExpenses() }, [])

  async function fetchExpenses() {
    setLoading(true)
    const { data, error } = await supabase
      .from('expenses').select('*').order('date', { ascending: false })
    if (error) setError(error.message)
    else setExpenses(data)
    setLoading(false)
  }

  async function handleAdd(newExpense) {
    const { data, error } = await supabase
      .from('expenses').insert([newExpense]).select()
    if (error) alert('Error adding expense: ' + error.message)
    else setExpenses(prev => [data[0], ...prev])
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this expense?')) return
    const { error } = await supabase.from('expenses').delete().eq('id', id)
    if (error) alert('Error deleting expense: ' + error.message)
    else setExpenses(prev => prev.filter(e => e.id !== id))
  }

  async function handleEdit(updated) {
    const { error } = await supabase
      .from('expenses')
      .update({
        description: updated.description,
        amount: updated.amount,
        category: updated.category,
        date: updated.date,
      })
      .eq('id', updated.id)
    if (error) alert('Error updating: ' + error.message)
    else setExpenses(prev => prev.map(e => e.id === updated.id ? updated : e))
  }

  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0)
  const thisMonth = expenses.filter(e => {
    const d = new Date(e.date), now = new Date()
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
  }).reduce((sum, e) => sum + Number(e.amount), 0)
  const topCat = (() => {
    const t = {}
    expenses.forEach(e => { t[e.category] = (t[e.category]||0) + Number(e.amount) })
    return Object.entries(t).sort((a,b) => b[1]-a[1])[0]?.[0] || '—'
  })()

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div>
            <h1 className={styles.logo}>Trackr</h1>
            <p className={styles.tagline}>Your personal expense dashboard</p>
          </div>
          <div className={styles.phaseBadge}>Supabase connected</div>
        </div>
      </header>

      <main className={styles.main}>
        {error && <div style={{background:'#fdf0ef',border:'1px solid #f5c0bc',borderRadius:8,padding:'12px 16px',color:'#c0392b',fontSize:14}}>⚠️ {error}</div>}
        {loading ? (
          <div style={{textAlign:'center',padding:'4rem',color:'var(--text-3)'}}>Loading your expenses...</div>
        ) : (
          <>
            <section className={styles.statsRow}>
              <StatCard label="Total spent" value={`₹${total.toLocaleString('en-IN')}`} sub={`${expenses.length} expenses`} accent />
              <StatCard label="This month" value={`₹${thisMonth.toLocaleString('en-IN')}`} />
              <StatCard label="Top category" value={topCat} />
              <StatCard label="Average expense" value={expenses.length ? `₹${Math.round(total/expenses.length).toLocaleString('en-IN')}` : '—'} />
            </section>
            <section className={styles.twoCol}>
              <AddExpenseForm onAdd={handleAdd} />
              <SpendingChart expenses={expenses} />
            </section>
            <ExpenseList expenses={expenses} onDelete={handleDelete} onEdit={handleEdit} />
          </>
        )}
      </main>

      <footer className={styles.footer}>
        <p>Built with React + Supabase · Phase 2 complete ✓</p>
      </footer>
    </div>
  )
}