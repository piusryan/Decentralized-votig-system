import React, { useState } from "react";
import Web3 from "web3";

const Auth = ({ accounts = [], onSubmit }) => {
  const [addr, setAddr] = useState("");
  const [pk, setPk] = useState("");
  const isValid = (a) => {
    try {
      return Web3.utils.isAddress(a);
    } catch {
      return false;
    }
  };
  const isValidPk = (p) => {
    const trimmed = (p || "").trim();
    if (!trimmed) return false;
    const hex = trimmed.startsWith("0x") ? trimmed : `0x${trimmed}`;
    return Web3.utils.isHexStrict(hex) && hex.length === 66;
  };
  const submit = (e) => {
    e.preventDefault();
    const trimmed = addr.trim();
    if (!isValid(trimmed)) {
      window.alert("Enter a valid Ethereum address.");
      return;
    }
    if (!isValidPk(pk)) {
      window.alert("Enter a valid private key (64 hex chars).");
      return;
    }
    onSubmit({ address: trimmed, privateKey: pk.trim().startsWith("0x") ? pk.trim() : `0x${pk.trim()}` });
  };
  return (
    <div className="auth-hero">
      <div className="auth-overlay">
        <div className="auth-card">
          <div className="auth-header">
            <img
              src={require("./images/ECIlogo.jpg")}
              className="auth-logo eci"
              alt="ECI"
            />
            <img
              src={require("./images/lionemblem.jpg")}
              className="auth-logo emblem"
              alt="Emblem"
            />
          </div>
          <h2>Voter Authentication</h2>
          <h5>Aadhaar Name and Password (local address + private key)</h5>
          <form onSubmit={submit} className="auth-form-vertical">
            <label className="auth-label">Aadhaar Name (Account Address)</label>
            <input
              type="text"
              value={addr}
              onChange={(e) => setAddr(e.target.value)}
              placeholder="0x..."
              className="auth-input"
              autoComplete="off"
            />
            <label className="auth-label">Password (Private Key)</label>
            <input
              type="password"
              value={pk}
              onChange={(e) => setPk(e.target.value)}
              placeholder="Private key"
              className="auth-input"
              autoComplete="off"
            />
            <button type="submit" className="auth-btn">
              Continue to Voting
            </button>
          </form>
          {accounts && accounts.length > 0 && (
            <div className="auth-accounts">
              <div className="helper-text">Quick select local accounts</div>
              <div className="account-list">
                {accounts.slice(0, 5).map((a) => (
                  <button
                    type="button"
                    key={a}
                    className="account-chip"
                    onClick={() => setAddr(a)}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
