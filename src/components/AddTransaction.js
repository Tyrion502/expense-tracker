import React, { useState } from "react";

const AddTransaction = ({ addTransaction }) => {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  const onSubmit = (e) => {
    e.preventDefault();

    if (!text || !amount) {
      alert("Please enter text and amount!");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      text,
      amount: type === "income" ? +amount : -amount,
    };

    addTransaction(newTransaction);
    setText("");
    setAmount("");
  };

  return (
    <div>
      <h3>Add New Transaction</h3>
      <form onSubmit={onSubmit}>
        <div className="form-control">
          <label>Description</label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g. Salary, Lunch, Book"
          />
        </div>

        <div className="form-control">
          <label>Amount (RM)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
          />
        </div>

        <div className="type-buttons">
          <button
            type="button"
            className={type === "income" ? "active" : ""}
            onClick={() => setType("income")}
          >
            Income
          </button>
          <button
            type="button"
            className={type === "expense" ? "active" : ""}
            onClick={() => setType("expense")}
          >
            Expense
          </button>
        </div>

        <button className="btn">Add Transaction</button>
      </form>
    </div>
  );
};

export default AddTransaction;
