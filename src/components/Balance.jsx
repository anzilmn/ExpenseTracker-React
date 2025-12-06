import React, { useContext } from 'react';
// ✅ FIX: The GlobalContext is now exported from the GlobalContextDef file
import { GlobalContext } from '../context/GlobalContextDef'; 

export const Balance = () => {
  // Destructures the transactions array from the global state
  const { transactions } = useContext(GlobalContext);

  // 1. Get an array of just the amount values
  const amounts = transactions.map(transaction => transaction.amount);
  
  // 2. Calculate the total balance: sums all amounts and formats to 2 decimal places
  const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
  
  // 3. Determine the sign for display
  const sign = total < 0 ? '-' : '';

  return (
    <div className="balance-container">
      <h4>Your Balance</h4>
      {/* Applies 'minus' class for red color if total is negative, 'plus' otherwise */}
      <h1 className={total < 0 ? 'minus' : 'plus'}>
        {/* Displays the sign, dollar symbol, and the absolute value of the total */}
        {sign}${Math.abs(total).toFixed(2)}
      </h1>
    </div>
  );
};

export default Balance;