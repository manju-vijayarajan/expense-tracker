const IncomeExpense = ({ income, expense }) => (
  <div className="inc-exp-container">
    <div className="income">
      <h4>Income</h4>
      <p className="money plus">+₹{income.toFixed(2)}</p>
    </div>
    <div className="expense">
      <h4>Expense</h4>
      <p className="money minus">-₹{Math.abs(expense).toFixed(2)}</p>
    </div>
  </div>
);
export default IncomeExpense;
