import React, { useContext } from 'react';
// ✅ FIX: The GlobalContext is now exported from the GlobalContextDef file
import { GlobalContext } from '../context/GlobalContextDef'; 

export const IncomeExpenseSummary = () => {
  // Destructure transactions from the global state
  const { transactions } = useContext(GlobalContext);

  // Get an array of just the numeric amounts
  const amounts = transactions.map(transaction => transaction.amount);

  // --- Calculate Income ---
  // Filters for positive amounts and sums them up
  const income = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);

  // --- Calculate Expense ---
  // Filters for negative amounts, sums them, and multiplies by -1 to show a positive expense number
  const expense = (
    amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) *
    -1 
  ).toFixed(2);

  return (
    <div className="inc-exp-container">
      <div>
        <h4>Income</h4>
        <p className="money plus">${income}</p>
      </div>
      <div>
        <h4>Expense</h4>
        <p className="money minus">${expense}</p>
      </div>
    </div>
  );
};

export default IncomeExpenseSummary;