import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, Cell
} from 'recharts'
import { CATEGORY_COLORS } from '../mockData'
import styles from './SpendingChart.module.css'

// This component takes all the expenses and draws a bar chart showing
// how much was spent in each category.
// "recharts" is the library we use — it takes our data and draws the chart for us.

// Custom tooltip — what appears when you hover over a bar
function CustomTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const { name, value } = payload[0].payload
    return (
      <div className={styles.tooltip}>
        <p className={styles.tooltipLabel}>{name}</p>
        <p className={styles.tooltipValue}>₹{value.toLocaleString('en-IN')}</p>
      </div>
    )
  }
  return null
}

export default function SpendingChart({ expenses }) {
  // Group expenses by category and sum up the amounts
  // This turns a flat list of expenses into data recharts can use
  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount
    return acc
  }, {})

  // Convert the object to an array of { name, value } objects
  const chartData = Object.entries(categoryTotals)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value) // show biggest spenders first

  if (chartData.length === 0) {
    return (
      <div className={styles.card}>
        <h2 className={styles.title}>Spending by category</h2>
        <p className={styles.empty}>No expenses yet. Add one to see your chart!</p>
      </div>
    )
  }

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Spending by category</h2>
      <div className={styles.chartWrap}>
        {/* ResponsiveContainer makes the chart fit any screen size */}
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData} barSize={32} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12, fill: 'var(--text-2)', fontFamily: 'DM Sans' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={v => `₹${(v/1000).toFixed(0)}k`}
              tick={{ fontSize: 11, fill: 'var(--text-3)', fontFamily: 'DM Sans' }}
              axisLine={false}
              tickLine={false}
              width={42}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.04)' }} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {chartData.map(entry => (
                <Cell
                  key={entry.name}
                  fill={CATEGORY_COLORS[entry.name] || '#9e9c94'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
