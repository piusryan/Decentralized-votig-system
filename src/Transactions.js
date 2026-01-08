import React, { useEffect, useState } from "react";
import { getTxs, clearTxs } from "./txStore";

const Transactions = () => {
  const [txs, setTxs] = useState([]);
  const refresh = () => setTxs(getTxs().reverse());
  useEffect(() => {
    refresh();
  }, []);
  const clearAll = () => {
    clearTxs();
    localStorage.removeItem("used_logins");
    refresh();
  };
  return (
    <div className="tx-container">
      <h2>Transactions</h2>
      <div className="helper-text">Local transaction records</div>
      <div className="tx-actions">
        <button className="auth-btn" onClick={refresh}>Refresh</button>
        <button className="auth-btn" onClick={clearAll}>Clear All</button>
      </div>
      <div className="tx-list">
        {txs.length === 0 && <div className="tx-empty">No transactions</div>}
        {txs.map((t) => (
          <div key={t.hash + t.timestamp} className="tx-card">
            <div className="tx-row">
              <div className="tx-label">Hash</div>
              <div className="tx-value">{t.hash}</div>
            </div>
            <div className="tx-row">
              <div className="tx-label">From</div>
              <div className="tx-value">{t.from}</div>
            </div>
            <div className="tx-row">
              <div className="tx-label">Candidate</div>
              <div className="tx-value">{t.candidateId}</div>
            </div>
            <div className="tx-row">
              <div className="tx-label">Network</div>
              <div className="tx-value">{t.networkId}</div>
            </div>
            <div className="tx-row">
              <div className="tx-label">Time</div>
              <div className="tx-value">{new Date(t.timestamp).toLocaleString()}</div>
            </div>
            <div className="tx-status">{t.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Transactions;
