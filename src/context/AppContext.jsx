import React, { useState, useEffect } from 'react';
// 💡 Import the context object from its new dedicated file
import { GlobalContext } from './GlobalContextDef'; 

// Constants are still defined here (but no longer exported)
const storedTransactions = localStorage.getItem('transactions');
const defaultTransactions = storedTransactions 
  ? JSON.parse(storedTransactions) 
  : [
      { id: 1, text: 'Flower', amount: -20 },
      { id: 2, text: 'Salary', amount: 300 }
    ];

// 🛑 The GlobalContext definition is GONE from this file!

// 3. Define the Provider component
const AppProvider = ({ children }) => { 
  const [transactions, setTransactions] = useState(defaultTransactions); 

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]); 

  function deleteTransaction(id) {
    setTransactions(prevTransactions => 
      prevTransactions.filter(transaction => transaction.id !== id)
    );
  }

  function addTransaction(transaction) {
    setTransactions(prevTransactions => 
      [transaction, ...prevTransactions]
    );
  }

  return (
    <GlobalContext.Provider value={{
      transactions,
      deleteTransaction,
      addTransaction
    }}>
      {children}
    </GlobalContext.Provider>
  );
};

// 4. This remains the single default export.
export default AppProvider;