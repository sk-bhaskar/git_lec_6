import { useState } from 'react';

function App() {

  const [expenses, setExpenses] = useState([
    { id: 1, title: 'Groceries', amount: 50, category: 'Food' },
    { id: 2, title: 'Movie Ticket', amount: 15, category: 'Entertainment' },
  ]);


  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');


  const [filter, setFilter] = useState('All');


  const addExpense = (e) => {
    e.preventDefault();
    if (!title || !amount) return;

    const newExpense = {
      id: Date.now(),
      title,
      amount: parseFloat(amount),
      category,
    };

    setExpenses([...expenses, newExpense]);
    

    setTitle('');
    setAmount('');
  };


  const deleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };


  const filteredExpenses = filter === 'All' 
    ? expenses 
    : expenses.filter(exp => exp.category === filter);

  const totalAmount = filteredExpenses.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '500px' }}>
      <h1>Expense Tracker</h1>


      <form onSubmit={addExpense} style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexDirection: 'column' }}>
        <input 
          type="text" placeholder="Title" value={title}
          onChange={(e) => setTitle(e.target.value)} 
        />
        <input 
          type="number" placeholder="Amount" value={amount}
          onChange={(e) => setAmount(e.target.value)} 
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Food">Food</option>
          <option value="Bills">Bills</option>
          <option value="Entertainment">Entertainment</option>
        </select>
        <button type="submit" style={{ backgroundColor: '#646cff', color: 'white' }}>Add Expense</button>
      </form>

      <hr />


      <div style={{ margin: '20px 0' }}>
        <label>Filter by Category: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="Food">Food</option>
          <option value="Bills">Bills</option>
          <option value="Entertainment">Entertainment</option>
        </select>
      </div>


      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filteredExpenses.map((exp) => (
          <li key={exp.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #ddd' }}>
            <span>{exp.title} ({exp.category})</span>
            <span>
              <strong>${exp.amount}</strong>
              <button onClick={() => deleteExpense(exp.id)} style={{ marginLeft: '10px', color: 'red' }}>Delete</button>
            </span>
          </li>
        ))}
      </ul>

      <h3 style={{ marginTop: '20px' }}>Total Spent: ${totalAmount.toFixed(2)}</h3>
    </div>
  );
}

export default App;