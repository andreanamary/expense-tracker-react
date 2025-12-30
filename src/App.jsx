import React, { useState } from "react";
import "./App.css";

import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import jsPDF from "jspdf";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  /* ADD TRANSACTION */
  const addTransaction = () => {
    if (!title || !amount) return;

    const value =
      type === "expense" ? -Number(amount) : Number(amount);

    setTransactions([
      ...transactions,
      { id: Date.now(), title, amount: value, type }
    ]);

    setTitle("");
    setAmount("");
    setType("income");
  };

  /* DELETE TRANSACTION */
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  /* CALCULATIONS */
  const income = transactions
    .filter(t => t.amount > 0)
    .reduce((a, t) => a + t.amount, 0);

  const expense = transactions
    .filter(t => t.amount < 0)
    .reduce((a, t) => a + t.amount, 0);

  const balance = income + expense;

  /* CSV EXPORT */
  const exportCSV = () => {
    if (transactions.length === 0) return;

    let csv = "Title,Type,Amount\n";
    transactions.forEach(t => {
      csv += `${t.title},${t.type},${Math.abs(t.amount)}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "expense_tracker.csv";
    a.click();

    window.URL.revokeObjectURL(url);
  };

  /* PDF EXPORT (FIXED VERSION) */
  const exportPDF = () => {
    if (transactions.length === 0) return;

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Expense Tracker Report", 20, 20);

    doc.setFontSize(12);
    doc.text(`Income: ₹${income}`, 20, 35);
    doc.text(`Expense: ₹${Math.abs(expense)}`, 20, 45);
    doc.text(`Balance: ₹${balance}`, 20, 55);

    let y = 70;
    doc.text("Transactions:", 20, y);
    y += 10;

    transactions.forEach((t, index) => {
      doc.text(
        `${index + 1}. ${t.title} (${t.type}) - ₹${Math.abs(t.amount)}`,
        20,
        y
      );
      y += 10;
    });

    doc.save("expense_report.pdf");
  };

  /* PIE CHART DATA */
  const pieData = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        data: [income, Math.abs(expense)],
        backgroundColor: ["#4caf50", "#f44336"]
      }
    ]
  };

  return (
    <div className="page">
      <div className="container">
        <h1 className="title">Expense Tracker</h1>

        <p className="balance">Balance: ₹{balance}</p>

        <div className="summary">
          <p className="income">Income: ₹{income}</p>
          <p className="expense">Expense: ₹{Math.abs(expense)}</p>
        </div>

        {transactions.length > 0 && (
          <div style={{ marginBottom: "20px" }}>
            <Pie data={pieData} />
          </div>
        )}

        <div className="form">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={e => setAmount(e.target.value)}
          />

          <div style={{ marginBottom: "10px" }}>
            <label>
              <input
                type="radio"
                checked={type === "income"}
                onChange={() => setType("income")}
              />
              Income
            </label>

            &nbsp;&nbsp;&nbsp;

            <label>
              <input
                type="radio"
                checked={type === "expense"}
                onChange={() => setType("expense")}
              />
              Expense
            </label>
          </div>

          <button onClick={addTransaction}>
            Add Transaction
          </button>

          <button
            onClick={exportCSV}
            style={{ marginTop: "8px", background: "#1976d2" }}
          >
            Export CSV
          </button>

          <button
            onClick={exportPDF}
            style={{ marginTop: "8px", background: "green" }}
          >
            Export PDF
          </button>
        </div>

        <ul style={{ marginTop: "20px", padding: 0 }}>
          {transactions.map(t => (
            <li
              key={t.id}
              style={{
                listStyle: "none",
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "8px",
                padding: "8px",
                background: "#fff9c4"
              }}
            >
              <span>
                {t.title} — ₹{Math.abs(t.amount)}
              </span>

              <button
                onClick={() => deleteTransaction(t.id)}
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  cursor: "pointer"
                }}
              >
                X
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
