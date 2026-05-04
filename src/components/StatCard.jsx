import styles from './StatCard.module.css'

// A "StatCard" shows one important number — like total spending or number of expenses.
// Props:
//   label  — the description shown above the number (e.g. "Total this month")
//   value  — the formatted value to display (e.g. "₹12,400")
//   sub    — a small note below the number (optional)
//   accent — if true, highlights the card in green

export default function StatCard({ label, value, sub, accent }) {
  return (
    <div className={`${styles.card} ${accent ? styles.accent : ''}`}>
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>{value}</p>
      {sub && <p className={styles.sub}>{sub}</p>}
    </div>
  )
}
