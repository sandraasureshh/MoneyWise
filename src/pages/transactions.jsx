
import { useState } from 'react';

function Transactions({ transactions, setTransactions }) {

  // State for search and filters
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');

  // Get unique categories from existing transactions
  const categories = [
    ...new Set(transactions.map(transaction => transaction.category))
  ];

  // Filter transactions based on user selections
  const filteredTransactions = transactions.filter(transaction => {

    const matchesSearch = transaction.description
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesType =
      filterType === 'all' || transaction.type === filterType;

    const matchesCategory =
      filterCategory === 'all' ||
      transaction.category === filterCategory;

    return matchesSearch && matchesType && matchesCategory;
  });

 
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this transaction?'
    );

    if (confirmed) {
      setTransactions(
        transactions.filter(transaction => transaction.id !== id)
      );
    }
  };

  return (
    <div className="transactions-page">

      <h1>Transactions</h1>
      <p className="subtitle">
        Manage all your income and expenses.
      </p>

      {/* Search and filters */}
      <div className="transaction-controls">

        <input
          type="text"
          placeholder="Search transactions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="all">All Categories</option>

          {categories.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

      </div>

  
      <section className="all-transactions">

        <h2>All Transactions ({filteredTransactions.length})</h2>

        {filteredTransactions.length === 0 ? (

          <p className="no-transactions">
            No transactions found.
          </p>

        ) : (

          filteredTransactions.map(transaction => (

            <div className="transaction" key={transaction.id}>

              <div className="transaction-info">
                <h4>{transaction.description}</h4>

                <p>
                  {transaction.category} · {transaction.date}
                </p>
              </div>

              <div className="transaction-actions">

                <span className={transaction.type}>
                  {transaction.type === 'income' ? '+' : '-'}
                  ₹{transaction.amount.toLocaleString('en-IN')}
                </span>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(transaction.id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))

        )}

      </section>

    </div>
  );
}

export default Transactions;
