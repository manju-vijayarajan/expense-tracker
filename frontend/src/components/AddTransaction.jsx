import { useState } from "react";

export default function AddTransaction({ onAdd }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!text || !amount) return;
    onAdd({ text, amount: +amount });
    setText("");
    setAmount("");
  };

  return (
    <div className="add-transaction">
      <h3>Add New Transaction</h3>
      <form onSubmit={submit}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter Description"
        />
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount (use - for expense)"
        />
        <button type="submit">Add Transaction</button>
      </form>
    </div>
  );
}
