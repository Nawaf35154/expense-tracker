# Expense Tracker Dashboard

A full-stack expense tracker built with React, Supabase, and deployed on Vercel.
Built phase-by-phase as a beginner learning project.

---

## Phase 1 — Run the app locally (you are here ✓)

### Step 1 — Make sure Node.js is installed
Open your terminal and type:
```
node --version
```
You should see something like `v20.x.x`. If you get an error, download Node.js from https://nodejs.org

### Step 2 — Unzip this project
Unzip the downloaded file somewhere easy to find, like your Desktop.

### Step 3 — Open the project in your terminal
On Windows: right-click the `expense-tracker` folder → "Open in Terminal"
On Mac: right-click the folder → "New Terminal at Folder"

### Step 4 — Install the dependencies
This downloads all the libraries the app needs (React, Recharts, etc.)
```
npm install
```
Wait for it to finish. You will see a `node_modules` folder appear.

### Step 5 — Start the app
```
npm run dev
```
You should see:
```
  VITE v5.x  ready in xxx ms
  ➜  Local: http://localhost:5173/
```

### Step 6 — Open the app
Open your browser and go to: http://localhost:5173

You should see your Expense Tracker Dashboard with sample data!

---

## Understanding the project structure

```
expense-tracker/
├── src/
│   ├── main.jsx              ← Entry point (don't touch this)
│   ├── App.jsx               ← ROOT component — controls all state
│   ├── App.module.css        ← Styles for the layout
│   ├── index.css             ← Global styles (fonts, colours, etc.)
│   ├── mockData.js           ← DEMO DATA (replaced in Phase 3)
│   ├── supabaseClient.js     ← Database connection (used in Phase 2)
│   └── components/
│       ├── StatCard.jsx      ← The summary number cards at the top
│       ├── AddExpenseForm.jsx← The form to add a new expense
│       ├── SpendingChart.jsx ← The bar chart (uses Recharts library)
│       └── ExpenseList.jsx   ← The scrollable list of expenses
├── index.html                ← The single HTML page
├── package.json              ← Project config + list of libraries
├── vite.config.js            ← Build tool config
└── .env.example              ← Template for your secret keys (Phase 2)
```

---

## What each file does (beginner explanation)

**App.jsx** — Think of this as the "manager". It holds the list of expenses
and passes them down to the other components. When you add or delete an expense,
App.jsx updates the list and React automatically re-draws everything.

**components/** — Each file is one "piece" of the UI. This is called
component-based architecture — you build small pieces and combine them.

**mockData.js** — Just fake data so the dashboard looks populated while we build.
In Phase 3, this gets replaced by real data from your database.

**supabaseClient.js** — This file will connect your app to the Supabase database.
You don't need to change it — just add your keys in .env.local (Phase 2).

---

## Phase 2 — Set up Supabase (coming next!)

1. Go to https://supabase.com and create a free account
2. Create a new project (choose a region close to India, e.g. Singapore)
3. Go to Table Editor → Create a new table called `expenses` with these columns:
   - `id`          → int8, primary key, auto-increment
   - `description` → text, not null
   - `amount`      → numeric, not null
   - `category`    → text, not null
   - `date`        → date, not null
   - `created_at`  → timestamptz, default: now()
4. Go to Settings → API and copy your Project URL and anon key
5. Create a file called `.env.local` in your project root and add:
   ```
   VITE_SUPABASE_URL=paste_your_url_here
   VITE_SUPABASE_ANON_KEY=paste_your_key_here
   ```
6. Restart the dev server: stop with Ctrl+C, then `npm run dev` again

---

## Phase 3 — Connect the app to Supabase

Replace the mock data with real database calls.
(Full instructions provided in next phase of the tutorial)

---

## Phase 4 — Deploy on Vercel

1. Push your code to GitHub (ask Claude for a Git tutorial if needed)
2. Go to https://vercel.com and sign up with GitHub
3. Click "New Project" → import your GitHub repository
4. In the Environment Variables section, add:
   - `VITE_SUPABASE_URL` = your Supabase URL
   - `VITE_SUPABASE_ANON_KEY` = your anon key
5. Click Deploy — Vercel gives you a live URL in ~60 seconds!
