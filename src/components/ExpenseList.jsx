import { CATEGORY_COLORS } from '../mockData'
import styles from './ExpenseList.module.css'

// This component shows all the expenses as a list of rows.
// Props:
//   expenses — the array of expense objects to show
//   onDelete — a function to call when the user clicks the delete button

export default function ExpenseList({ expenses, onDelete }) {
  // Sort so newest expenses appear at the top
  const sorted = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date))

  if (sorted.length === 0) {
    return (
      <div className={styles.card}>
        <h2 className={styles.title}>Recent expenses</h2>
        <p className={styles.empty}>No expenses yet. Add your first one above!</p>
      </div>
    )
  }

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Recent expenses</h2>
      <div className={styles.list}>
        {sorted.map(expense => (
          <div key={expense.id} className={styles.row}>

            {/* Left: colour dot + description + date */}
            <div className={styles.left}>
              <span
                className={styles.dot}
                style={{ background: CATEGORY_COLORS[expense.category] || '#9e9c94' }}
              />
              <div>
                <p className={styles.desc}>{expense.description}</p>
                <p className={styles.meta}>
                  {expense.category} · {formatDate(expense.date)}
                </p>
              </div>
            </div>

            {/* Right: amount + delete button */}
            <div className={styles.right}>
              <span className={styles.amount}>
                ₹{expense.amount.toLocaleString('en-IN')}
              </span>
              <button
                className={styles.deleteBtn}
                onClick={() => onDelete(expense.id)}
                title="Delete expense"
              >
                ×
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}

// Helper: converts "2025-05-01" into "1 May 2025"
function formatDate(dateStr) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
