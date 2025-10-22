import React from "react";

const TransactionList = ({ transactions, deleteTransaction }) => {
  return (
    <div>
      <h3>History</h3>
      <ul className="list">
        {transactions.length === 0 ? (
          <p>No transactions yet.</p>
        ) : (
          transactions.map((t) => (
            <li className={t.amount < 0 ? "minus" : "plus"} key={t.id}>
              {t.text}
              <span>
                {t.amount < 0 ? "-RM" : "+RM"}
                {Math.abs(t.amount)}
              </span>
              <button
                onClick={() => deleteTransaction(t.id)}
                className="delete-btn"
              >
                ❌
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default TransactionList;
