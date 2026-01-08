import React from "react";
import "./WalletPopup.css";

const WalletPopup = ({
  candidateId,
  candidateName,
  account,
  onConfirm,
  onReject,
  gasEstimate = "0.000021", // Dummy estimate
}) => {
  return (
    <div className="wallet-overlay">
      <div className="wallet-popup">
        <div className="wallet-header">
          <div className="wallet-logo-area">
            <div className="wallet-fox-circle">
              <span role="img" aria-label="fox">🦊</span>
            </div>
            <span className="network-badge">Sepolia</span>
          </div>
          <div className="account-pill">
            <div className="account-icon"></div>
            <span>{account ? `${account.substring(0, 6)}...${account.substring(38)}` : "0x..."}</span>
          </div>
        </div>

        <div className="wallet-content">
          <div className="tx-summary">
            <div className="tx-icon-circle">
               Contract Interaction
            </div>
            <h3>Confirm Transaction</h3>
            <div className="site-origin">https://election.commission.in</div>
          </div>

          <div className="tx-details">
            <div className="detail-row">
              <span className="label">Action</span>
              <span className="value">Vote for <strong>{candidateName}</strong> (ID: {candidateId})</span>
            </div>
            <div className="detail-row">
              <span className="label">Estimated Gas</span>
              <span className="value">{gasEstimate} ETH</span>
            </div>
            <div className="detail-row total">
              <span className="label">Total</span>
              <div className="value-group">
                <span className="value-eth">{gasEstimate} ETH</span>
                <span className="value-fiat">$0.00</span>
              </div>
            </div>
          </div>

          <div className="wallet-actions">
            <button className="btn-reject" onClick={onReject}>
              Reject
            </button>
            <button className="btn-confirm" onClick={onConfirm}>
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletPopup;
