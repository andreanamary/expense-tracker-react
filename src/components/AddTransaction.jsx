import { useState } from "react";

export default function AddTransaction({ onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  function handleSubmit(e) {
    e.preventDefault();

    if (title === "" || amount === "") return;

    const finalAmount =
      type === "expense" ? -Number(amount) : Number(amount);

    onAdd({
      title,
      amount: finalAmount,
    });

    setTitle("");
    setAmount("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title (Salary, Food...)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <br /><br />

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <br /><br />

      <button>Add</button>
    </form>
  );
}
