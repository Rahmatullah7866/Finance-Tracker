import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({ title: '', amount: '', category: 'Food' });

  const API_URL = "http://127.0.0.1:8000/api/expenses/";

  useEffect(() => { fetchExpenses(); }, []);

  const fetchExpenses = async () => {
    const res = await axios.get(API_URL);
    setExpenses(res.data);
  };

  const addExpense = async (e) => {
    e.preventDefault();
    await axios.post(API_URL, form);
    setForm({ title: '', amount: '', category: 'Food' });
    fetchExpenses();
  };

  const deleteExpense = async (id) => {
    await axios.delete(`${API_URL}${id}/`);
    fetchExpenses();
  };

  // Math Logic: Calculate total spent
  const total = expenses.reduce((sum, item) => sum + parseFloat(item.amount), 0);

  return (
    <div className="dashboard">
      <header>
        <h1>Finance Tracker</h1>
        <div className="balance-card">
          <p>Total Spent</p>
          <h2>${total.toFixed(2)}</h2>
        </div>
      </header>

      <form onSubmit={addExpense} className="expense-form">
        <input placeholder="Item Name" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required />
        <input type="number" placeholder="Amount" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} required />
        <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
          <option value="Food">Food</option>
          <option value="Rent">Rent</option>
          <option value="Transport">Transport</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Other">Other</option>
        </select>
        <button type="submit">Add Expense</button>
      </form>

      <div className="expense-list">
        {expenses.map(exp => (
          <div key={exp.id} className="expense-item">
            <div>
              <p className="exp-title">{exp.title}</p>
              <p className="exp-cat">{exp.category} • {exp.date}</p>
            </div>
            <div className="exp-right">
              <span className="exp-amount">-${exp.amount}</span>
              <button onClick={() => deleteExpense(exp.id)} className="del-btn">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;