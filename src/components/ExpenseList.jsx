import { useState } from 'react'
import styles from './ExpenseList.module.css'

const COLORS = {
  Food:'#1a6b4a', Transport:'#d4753a', Utilities:'#2563a8',
  Entertainment:'#8b45a3', Health:'#c0392b', Education:'#b07d12', Other:'#6b6960'
}
const CATS = ['Food','Transport','Utilities','Entertainment','Health','Education','Other']

export default function ExpenseList({ expenses, onDelete, onEdit }) {
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm]   = useState({})

  const sorted = [...expenses].sort((a,b) => new Date(b.date)-new Date(a.date))

  function startEdit(expense) { setEditingId(expense.id); setEditForm({...expense}) }
  function cancelEdit() { setEditingId(null); setEditForm({}) }
  function saveEdit() { onEdit({...editForm, amount: parseFloat(editForm.amount)}); setEditingId(null) }

  if (!sorted.length) return (
    <div className={styles.card}>
      <h2 className={styles.title}>Recent expenses</h2>
      <p className={styles.empty}>No expenses yet. Add your first one above!</p>
    </div>
  )

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Recent expenses</h2>
      <div className={styles.list}>
        {sorted.map(expense => (
          <div key={expense.id} className={styles.row}>
            {editingId === expense.id ? (
              <div className={styles.editRow}>
                <input className={styles.editInput} value={editForm.description} onChange={e=>setEditForm(p=>({...p,description:e.target.value}))} />
                <input className={styles.editInput} type="number" value={editForm.amount} onChange={e=>setEditForm(p=>({...p,amount:e.target.value}))} style={{width:'100px'}} />
                <input className={styles.editInput} type="date" value={editForm.date} onChange={e=>setEditForm(p=>({...p,date:e.target.value}))} />
                <select className={styles.editInput} value={editForm.category} onChange={e=>setEditForm(p=>({...p,category:e.target.value}))}>
                  {CATS.map(c=><option key={c}>{c}</option>)}
                </select>
                <button className={styles.saveBtn} onClick={saveEdit}>✓ Save</button>
                <button className={styles.cancelBtn} onClick={cancelEdit}>✕</button>
              </div>
            ) : (
              <div className={styles.viewRow}>
                <div className={styles.left}>
                  <span className={styles.dot} style={{background:COLORS[expense.category]||'#9e9c94'}} />
                  <div>
                    <p className={styles.desc}>{expense.description}</p>
                    <p className={styles.meta}>{expense.category} · {fmtDate(expense.date)}</p>
                  </div>
                </div>
                <div className={styles.right}>
                  <span className={styles.amount}>₹{Number(expense.amount).toLocaleString('en-IN')}</span>
                  <button className={styles.editBtn} onClick={()=>startEdit(expense)}>✏️</button>
                  <button className={styles.deleteBtn} onClick={()=>onDelete(expense.id)}>×</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function fmtDate(d) {
  if (!d) return ''
  return new Date(d+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})
}