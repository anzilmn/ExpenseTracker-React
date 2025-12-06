import React, { useContext } from 'react';
// ✅ FIX: The GlobalContext must be imported from its dedicated definition file
import { GlobalContext } from '../context/GlobalContextDef';

// Inline styles for the list item to hold the delete button correctly
const itemStyles = {
    // Style for the list item (li)
    li: {
        backgroundColor: '#1a1a33', // Dark background for the item (matches TransactionList container)
        color: '#ffffff', // White text
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
        padding: '10px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        margin: '10px 0',
        borderRadius: '5px',
        borderLeft: '5px solid transparent', // Overridden dynamically below
        position: 'relative', // CRITICAL: Allows delete button to position itself correctly
        transition: 'all 0.3s ease',
        cursor: 'default',
        fontSize: '1.1em', // Slightly larger text
    },
    // Style for the delete button (x)
    deleteBtn: {
        cursor: 'pointer',
        backgroundColor: '#c0392b', // Deep Red color
        color: '#ffffff',
        border: 'none',
        fontSize: '14px',
        padding: '4px 8px',
        borderRadius: '3px',
        opacity: 1, // Ensure full visibility
        transition: 'opacity 0.2s',
        marginLeft: '10px', 
        display: 'block', 
        zIndex: 10,
    },
    amountSpan: {
        fontWeight: 'bold',
        paddingRight: '10px',
    }
};

export const Transaction = ({ transaction }) => {
  const { deleteTransaction } = useContext(GlobalContext);
  
  // Custom border color based on transaction type
  const borderStyle = transaction.amount < 0 
    ? { borderLeftColor: '#e74c3c' } // Red for expense
    : { borderLeftColor: '#2ecc71' }; // Green for income

  return (
    <li 
        // Merge base item style with the dynamic border style
        style={{ ...itemStyles.li, ...borderStyle }}
        className={transaction.amount < 0 ? 'minus' : 'plus'}
    >
      {transaction.text}
      <span style={itemStyles.amountSpan}>
        {/* Displays '+' or '-' sign followed by the absolute value of the amount */}
        {transaction.amount < 0 ? '-' : '+'}${Math.abs(transaction.amount).toFixed(2)}
      </span>
      <button 
        onClick={() => deleteTransaction(transaction.id)} 
        style={itemStyles.deleteBtn} // Apply the delete button style
        className="delete-btn"
      >
        x
      </button>
    </li>
  );
};

export default Transaction;