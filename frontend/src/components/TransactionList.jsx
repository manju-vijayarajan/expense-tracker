export default function TransactionList({ transactions, onDelete }) {
  return (
    <div className="transactions">
      <h3>Transaction History</h3>
      <ul>
        {transactions.map((tx) => (
          <li
            key={tx._id}
            className={tx.amount < 0 ? "minus" : "plus"}
          >
            <span>{tx.text}</span>
            <span>₹{tx.amount}</span>
            <button onClick={() => onDelete(tx._id)}>✖</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
