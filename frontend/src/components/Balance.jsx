export default function Balance({ transactions }) {
  const total = transactions.reduce((sum, t) => sum + t.amount, 0);
  return (
    <div className="balance">
      <h4>Your Balance</h4>
      <h1>₹{total.toFixed(2)}</h1>
    </div>
  );
}
