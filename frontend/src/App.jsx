import React, { useEffect, useState } from "react";
import { fetchTransactions, addTransaction, deleteTransaction } from "./api";
import Header from "./components/Header";
import Balance from "./components/Balance";
import IncomeExpense from "./components/IncomeExpense";
import TransactionList from "./components/TransactionList";
import AddTransaction from "./components/AddTransaction";
import "./index.css";

export default function App() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetchTransactions().then(setTransactions);
  }, []);

  const handleAdd = async (tx) => {
    const saved = await addTransaction(tx);
    setTransactions((prev) => [saved, ...prev]);
  };

  const handleDelete = async (id) => {
    await deleteTransaction(id);
    setTransactions((prev) => prev.filter((t) => t._id !== id));
  };

  const amounts = transactions.map((t) => t.amount);
  const income = amounts.filter((a) => a > 0).reduce((a, b) => a + b, 0);
  const expense = amounts.filter((a) => a < 0).reduce((a, b) => a + b, 0);

  return (
    <div className="app-container">
      <div className="card">
        <Header />
        <Balance transactions={transactions} />
        <IncomeExpense income={income} expense={expense} />
        <TransactionList transactions={transactions} onDelete={handleDelete} />
        <AddTransaction onAdd={handleAdd} />
      </div>
    </div>
  );
}
