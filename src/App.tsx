
import { useState } from 'react'
import './App.css'

type Transaction = {
  id: number
  title: string
  amount: number
  type: 'income' | 'expense'
  date: string
}

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 1, title: 'Shopping', amount: 1500, type: 'expense', date: 'Today' },
    { id: 2, title: 'Freelance Income', amount: 8000, type: 'income', date: 'Yesterday' },
    { id: 3, title: 'Food & Dining', amount: 450, type: 'expense', date: 'Yesterday' },
  ])

  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState<'income' | 'expense'>('expense')

  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = income - expenses

  function addTransaction(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const value = Number(amount)

    if (!title.trim() || !Number.isFinite(value) || value <= 0) return

    const newTransaction: Transaction = {
      id: Date.now(),
      title: title.trim(),
      amount: value,
      type,
      date: 'Today',
    }

    setTransactions((previous) => [newTransaction, ...previous])
    setTitle('')
    setAmount('')
    setType('expense')
    setShowForm(false)
  }

  return (
    <div className="app">
      <header className="navbar">
        <h2 className="logo">Pock<span>Via.</span></h2>
        <nav>
          <a className="active">Overview</a>
          <a>Transactions</a>
          <a>Profile</a>
        </nav>
        <div className="avatar">P</div>
      </header>

      <main className="container">
        <section className="welcome">
          <div>
            <p className="eyebrow">YOUR FINANCES, SIMPLIFIED</p>
            <h1>Good day! 👋</h1>
            <p>Here's your financial overview.</p>
          </div>
          <button className="add-button" onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Close' : '+ Add Transaction'}
          </button>
        </section>

        {showForm && (
          <form className="transaction-form" onSubmit={addTransaction}>
            <h2>New Transaction</h2>

            <label>Description</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Groceries"
              required
            />

            <label>Amount (₹)</label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              required
            />

            <label>Transaction Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as 'income' | 'expense')}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>

            <button className="add-button" type="submit">
              Save Transaction
            </button>
          </form>
        )}

        <section className="summary">
          <div className="balance-card">
            <p>Total Balance</p>
            <h2>₹{balance.toLocaleString('en-IN')}</h2>
            <span>Your available balance</span>
          </div>

          <div className="stat-card">
            <p>Total Income</p>
            <h2>₹{income.toLocaleString('en-IN')}</h2>
            <span className="positive">↗ Money received</span>
          </div>

          <div className="stat-card">
            <p>Total Expenses</p>
            <h2>₹{expenses.toLocaleString('en-IN')}</h2>
            <span className="negative">↘ Money spent</span>
          </div>
        </section>

        <section className="transactions">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR ACTIVITY</p>
              <h2>Recent Transactions</h2>
            </div>
          </div>

          {transactions.map((transaction) => (
            <div className="transaction" key={transaction.id}>
              <div className="transaction-icon">
                {transaction.type === 'income' ? '💰' : '🛍️'}
              </div>

              <div className="transaction-info">
                <h3>{transaction.title}</h3>
                <p>{transaction.date} · {transaction.type}</p>
              </div>

              <strong className={transaction.type === 'income' ? 'positive' : 'negative'}>
                {transaction.type === 'income' ? '+' : '-'}
                ₹{transaction.amount.toLocaleString('en-IN')}
              </strong>
            </div>
          ))}
        </section>

        <footer>© 2026 PockVia. Your money, your way.</footer>
      </main>
    </div>
  )
}

export default App
