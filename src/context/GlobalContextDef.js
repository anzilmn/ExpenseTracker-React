import { createContext } from 'react';

// Get transactions from local storage, or use default data if none found
const storedTransactions = localStorage.getItem('transactions');

const defaultTransactions = storedTransactions 
  ? JSON.parse(storedTransactions) 
  : [
      { id: 1, text: 'Flower', amount: -20 },
      { id: 2, text: 'Salary', amount: 300 }
    ];

// This is the only export in this file
export const GlobalContext = createContext({
  transactions: defaultTransactions,
  deleteTransaction: () => {},
  addTransaction: () => {}
});