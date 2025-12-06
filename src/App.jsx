import React from 'react';
import './App.css'; 
import Header from './components/Header';
import Balance from './components/Balance';
import IncomeExpenseSummary from './components/IncomeExpenseSummary';
import TransactionList from './components/TransactionList';
import AddTransactionForm from './components/AddTransactionForm';

function App() {
  return (
    <div className="container">
      <Header />
      <div className="main-content">
        <Balance />
        <IncomeExpenseSummary />
        <TransactionList />
        <AddTransactionForm />
      </div>
    </div>
  );
}

export default App;