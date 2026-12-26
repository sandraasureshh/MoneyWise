
import { useState } from 'react';

function Lending({ records, setRecords }) {

  const [person, setPerson] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('lent');
  const [showForm, setShowForm] = useState(false);
  console.log("showForm:", showForm);
  const [date, setDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const handleAdd = () => {

    if (!person.trim() || !amount || Number(amount) <= 0) {
      alert('Please enter a person and a valid amount.');
      return;
      
    }

    const newRecord = {
      id: Date.now(),
      person: person.trim(),
      amount: Number(amount),
      type: type,
      date: date,
      settled: false
    };

    setRecords([...records, newRecord]);

    setPerson('');
    setAmount('');
    setType('lent');
    setDate(new Date().toISOString().split('T')[0]);
     setShowForm(false);
  };  

  const toggleSettled = (id) => {
    setRecords(records.map(record =>
      record.id === id
        ? { ...record, settled: !record.settled }
        : record
    ));
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this record?')) {
      setRecords(records.filter(record => record.id !== id));
    }
  };

  const totalLent = records
    .filter(r => r.type === 'lent' && !r.settled)
    .reduce((total, r) => total + r.amount, 0);

  const totalBorrowed = records
    .filter(r => r.type === 'borrowed' && !r.settled)
    .reduce((total, r) => total + r.amount, 0);

  return (
    <div className="lending-page">

      <h1>Lending & Borrowing</h1>
      <p>Keep track of money exchanged with people.</p>

      <section className="analytics-summary">

        <div className="summary-card">
          <h3>Yet to Receive</h3>
          <p>₹{totalLent.toLocaleString('en-IN')}</p>
        </div>

        <div className="summary-card">
          <h3>Yet to Repay</h3>
          <p>₹{totalBorrowed.toLocaleString('en-IN')}</p>
        </div>

      </section>


   <button
  className="add-record-btn"
  onClick={() => setShowForm(true)}
>
  + Add Record
</button>

{showForm && (
  <section className="analytics-section">
    <h2>TEST FORM - SANN</h2>

    <input
      type="text"
      placeholder="Person's name"
      value={person}
      onChange={e => setPerson(e.target.value)}
    />

    <input
      type="number"
      min="0"
      step="0.01"
      placeholder="Amount"
      value={amount}
      onChange={e => setAmount(e.target.value)}
    />

    <select
      value={type}
      onChange={e => setType(e.target.value)}
    >
      <option value="lent">I Lent Money</option>
      <option value="borrowed">I Borrowed Money</option>
    </select>

    <input
      type="date"
      value={date}
      onChange={e => setDate(e.target.value)}
    />

    <button
      className="add-record-btn"
      onClick={() => {
        handleAdd();
      }}
    >
      Save Record
    </button>

    <button onClick={() => setShowForm(false)}>
      Cancel
    </button>
  </section>
)}

      <section className="analytics-section">

        <h2>Records ({records.length})</h2>

        {records.length === 0 ? (

          <p>No lending or borrowing records yet.</p>

        ) : (

          records.map(record => (

            <div className="transaction" key={record.id}>

              <div>
                <h4>{record.person}</h4>

                <p>
                  {record.type === 'lent' ? 'You lent' : 'You borrowed'}
                  {' · '}{record.date}
                </p>

                <p>
                  {record.settled ? 'Settled' : 'Pending'}
                </p>
              </div>

              <div className="transaction-actions">

                <strong>
                  ₹{record.amount.toLocaleString('en-IN')}
                </strong>

                <button
                  onClick={() => toggleSettled(record.id)}
                >
                  {record.settled ? 'Reopen' : 'Mark settled'}
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(record.id)}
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

export default Lending;
