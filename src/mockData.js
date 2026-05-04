// This is DEMO DATA used in Phase 1 so the dashboard looks real.
// In Phase 2, we will DELETE this file and fetch real data from Supabase instead.

export const MOCK_EXPENSES = [
  { id: 1, description: 'Grocery shopping',   amount: 2450, category: 'Food',          date: '2025-05-01' },
  { id: 2, description: 'Electricity bill',   amount: 1800, category: 'Utilities',     date: '2025-05-03' },
  { id: 3, description: 'Movie tickets',       amount: 600,  category: 'Entertainment', date: '2025-05-05' },
  { id: 4, description: 'Bus pass',            amount: 500,  category: 'Transport',     date: '2025-05-06' },
  { id: 5, description: 'Restaurant dinner',   amount: 1200, category: 'Food',          date: '2025-05-08' },
  { id: 6, description: 'Internet bill',       amount: 999,  category: 'Utilities',     date: '2025-05-10' },
  { id: 7, description: 'Gym membership',      amount: 800,  category: 'Health',        date: '2025-05-12' },
  { id: 8, description: 'Petrol',              amount: 1500, category: 'Transport',     date: '2025-05-14' },
  { id: 9, description: 'Book — Clean Code',   amount: 650,  category: 'Education',     date: '2025-05-15' },
  { id: 10,description: 'Vegetables & fruits', amount: 780,  category: 'Food',          date: '2025-05-17' },
  { id: 11,description: 'Doctor visit',        amount: 500,  category: 'Health',        date: '2025-05-18' },
  { id: 12,description: 'Netflix',             amount: 499,  category: 'Entertainment', date: '2025-05-20' },
]

export const CATEGORIES = ['Food', 'Transport', 'Utilities', 'Entertainment', 'Health', 'Education', 'Other']

export const CATEGORY_COLORS = {
  Food:          '#1a6b4a',
  Transport:     '#d4753a',
  Utilities:     '#2563a8',
  Entertainment: '#8b45a3',
  Health:        '#c0392b',
  Education:     '#b07d12',
  Other:         '#6b6960',
}
