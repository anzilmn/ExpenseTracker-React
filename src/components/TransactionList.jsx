import React, { useContext } from 'react';
// ✅ FIX: The GlobalContext must be imported from its dedicated definition file
import { GlobalContext } from '../context/GlobalContextDef';
import Transaction from './Transaction'; 

// Inline styles for the "Premium/Futuristic" theme
const styles = {
  // Style for the main container or list wrapper
  container: {
    padding: '20px',
    backgroundColor: '#0a0a1a', // Deep space background
    borderRadius: '12px',
    boxShadow: '0 0 20px rgba(0, 255, 255, 0.2)', // Light cyan glow effect
    marginTop: '30px',
  },
  // Style for the History heading (H3)
  heading: {
    color: '#00ffff', // Bright cyan color
    borderBottom: '2px solid #00ffff',
    paddingBottom: '10px',
    marginBottom: '15px',
    textTransform: 'uppercase',
    letterSpacing: '3px',
    fontSize: '1.5em',
    textShadow: '0 0 5px rgba(0, 255, 255, 0.8)', // Subtle glow for text
  },
  // Style for the unordered list (UL)
  list: {
    listStyle: 'none',
    padding: '0',
    maxHeight: '300px', // Scrollable history view
    overflowY: 'auto',
    border: '1px solid #1a1a33', // Dark separator
    borderRadius: '8px',
  },
};


export const TransactionList = () => {
  // Destructures the transactions array from the global state
  const { transactions } = useContext(GlobalContext);

  return (
    // Apply the container style using the 'div' element for the whole section
    <div style={styles.container}>
      {/* Apply the heading style */}
      <h3 style={styles.heading}>
        Transaction History
      </h3>
      {/* Apply the list style */}
      <ul style={styles.list}>
        {/* Iterate over the transactions array and render a Transaction component for each item */}
        {transactions.map(transaction => (
          <Transaction 
            key={transaction.id} // Essential for list rendering performance in React
            transaction={transaction} // Pass the individual transaction object as a prop
            // NOTE: The Transaction component itself must contain styling 
            // for the individual list item (<li>) and the delete button.
          />
        ))}
      </ul>
    </div>
  );
};

export default TransactionList;