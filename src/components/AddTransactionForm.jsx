import React, { useState, useContext } from 'react';
// ✅ FIX: The GlobalContext is now exported from the GlobalContextDef file
import { GlobalContext } from '../context/GlobalContextDef'; 

// Exported function name matches file name for clarity
export const AddTransactionForm = () => {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState(0);

  const { addTransaction } = useContext(GlobalContext);

  const onSubmit = e => {
    e.preventDefault();

    // Basic Validation
    if (!text || amount === 0) {
      // You may want to replace 'alert' with a cleaner UI notification
      alert('Please enter a valid text and amount.'); 
      return;
    }

    const newTransaction = {
      // Basic ID generation - fine for local storage, but use UUID for production
      id: Math.floor(Math.random() * 100000000), 
      text,
      // Convert amount string to number (important!)
      amount: +amount 
    };

    addTransaction(newTransaction);
    
    // Clear the form
    setText('');
    setAmount(0);
  };

  return (
    <>
      <h3>Add New Transaction</h3>
      <form onSubmit={onSubmit}>
        <div className="form-control">
          <label htmlFor="text">Text</label>
          <input 
            type="text" 
            value={text} 
            onChange={(e) => setText(e.target.value)} 
            placeholder="Enter description..." 
            required 
          />
        </div>
        <div className="form-control">
          <label htmlFor="amount">
            Amount <br />
            (negative - expense, positive - income)
          </label>
          <input 
            type="number" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)} 
            placeholder="Enter amount..." 
            required 
          />
        </div>
        <button className="btn">Add Transaction</button>
      </form>
    </>
  );
};

export default AddTransactionForm;