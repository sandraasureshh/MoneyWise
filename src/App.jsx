
import { useState, useEffect } from 'react';
import './App.css';
import Transactions from './pages/transactions';
import Analytics from './pages/analytics';
import Lending from './pages/lending';

function App() {


 
const [transactions, setTransactions] = useState(() => {
  const savedTransactions = localStorage.getItem('transactions');

  return savedTransactions
    ? JSON.parse(savedTransactions)
    : [
        {
          id: 1,
          description: 'Groceries',
          amount: 1200,
          type: 'expense',
          category: 'Food',
          date: '2026-12-20'
        },
        {
          id: 2,
          description: 'Pocket Money',
          amount: 5000,
          type: 'income',
          category: 'Allowance',
          date: '2026-12-19'
        },
        {
          id: 3,
          description: 'Movie',
          amount: 350,
          type: 'expense',
          category: 'Entertainment',
          date: '2026-12-18'
        }
      ];
});

useEffect(() => {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}, [transactions]);


const [records, setRecords] = useState(() => {
  const savedRecords = localStorage.getItem('lendingRecords');

  return savedRecords ? JSON.parse(savedRecords) : [];
});

useEffect(() => {
  localStorage.setItem('lendingRecords', JSON.stringify(records));
}, [records]);

  const income = transactions
    .filter(transaction => transaction.type === 'income')
    .reduce((total, transaction) => total + transaction.amount, 0);

  const expense = transactions
    .filter(transaction => transaction.type === 'expense')
    .reduce((total, transaction) => total + transaction.amount, 0);

  const balance = income - expense;

  const [showForm, setShowForm] = useState(false);

const [description, setDescription] = useState('');

const [amount, setAmount] = useState('');

const [type, setType] = useState('expense');

const [category, setCategory] = useState('Food');

const handleSave = () => {
  const newTransaction = {
    id: Date.now(),
    description: description,
    amount: Number(amount),
    type: type,
    category: category,
    date: new Date().toISOString().split('T')[0]
  };

  setTransactions([...transactions, newTransaction]);

  setDescription('');
  setAmount('');
  setType('expense');
  setCategory('Food');

  setShowForm(false);
};

const [activePage, setActivePage] = useState('Dashboard');

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>MoneyWise</h2>

        <nav>
  <button onClick={() => setActivePage('Dashboard')}>
    Dashboard
  </button>

  <button onClick={() => setActivePage('Transactions')}>
    Transactions
  </button>

  <button onClick={() => setActivePage('Analytics')}>
    Analytics
  </button>

  <button onClick={() => setActivePage('Lending')}>
    Lending
  </button>
</nav>

      </aside>

      <main className="main-content">

        {activePage === 'Dashboard' && (
  <>

        <h1>Welcome back, Sann!</h1>
        <p className="subtitle">
          Here's an overview of your finances.
        </p>

        <section className="summary">

          <div className="summary-card balance-card">
            <h3>Total Balance</h3>
            <p>₹{balance.toLocaleString('en-IN')}</p>
          </div>

          <div className="summary-card income-card">
            <h3>Monthly Income</h3>
            <p>₹{income.toLocaleString('en-IN')}</p>
          </div>

          <div className="summary-card expense-card">
            <h3>Monthly Expenses</h3>
            <p>₹{expense.toLocaleString('en-IN')}</p>
          </div>

        </section>


      <button
  className="add-transaction-btn"
  onClick={() => setShowForm(true)}
>
  + Add Transaction
</button>

{showForm && (
  <div className="transaction-form">

    <h2>Add Transaction</h2>

    <input
      type="text"
      placeholder="Description"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
    />

    <input
      type="number"
      placeholder="Amount"
      value={amount}
      onChange={(e) => setAmount(e.target.value)}
    />

   
<select
  value={type}
  onChange={(e) => {
    const newType = e.target.value;
    setType(newType);
    setCategory(newType === 'income' ? 'Salary' : 'Food');
  }}
>
  <option value="expense">Expense</option>
  <option value="income">Income</option>
</select>


    
<select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  {type === 'income' ? (
    <>
      <option value="Salary">Salary</option>
      <option value="Allowance">Allowance</option>
      <option value="Scholarship">Scholarship</option>
      <option value="Gift">Gift</option>
      <option value="Other Income">Other Income</option>
    </>
  ) : (
    <>
      <option value="Food">Food</option>
      <option value="Travel">Travel</option>
      <option value="Shopping">Shopping</option>
      <option value="Entertainment">Entertainment</option>
      <option value="Bills">Bills</option>
      <option value="Education">Education</option>
      <option value="Other Expense">Other Expense</option>
    </>
  )}
</select>


<button onClick={handleSave}>
  Save Transaction
</button>




  </div>
)}



        <section className="recent-transactions">

          <h2>Recent Transactions</h2>

          {transactions.map(transaction => (
            <div className="transaction" key={transaction.id}>

              <div>
                <h4>{transaction.description}</h4>
                <p>{transaction.category} · {transaction.date}</p>
              </div>

              <span className={transaction.type}>
                {transaction.type === 'income' ? '+' : '-'}
                ₹{transaction.amount.toLocaleString('en-IN')}
              </span>

            </div>
          ))}

        </section>
          </>
        )}

        {activePage === 'Transactions' && (
  <Transactions
    transactions={transactions}
    setTransactions={setTransactions}
  />
)}

{activePage === 'Analytics' && (
  <Analytics transactions={transactions} />
)}

{activePage === 'Lending' && (
  <Lending
    records={records}
    setRecords={setRecords}
  />
)}
      </main>

    </div>
  );
}

export default App;
