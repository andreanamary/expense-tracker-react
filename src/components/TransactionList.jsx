export default function TransactionList({ transactions }) {
  return (
    <div>
      <h2>Transactions</h2>
      {transactions.map((t, index) => (
        <div
          key={index}
          className={`transaction ${t.amount > 0 ? "income" : "expense"}`}
        >
          {t.title} - ₹{Math.abs(t.amount)}
        </div>
      ))}
    </div>
  );
}
