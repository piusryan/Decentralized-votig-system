import React, { useState } from "react";
import WalletPopup from "./WalletPopup";

const Body = ({ canidate1, canidate2, canidate3,  votecanidate, account }) => {
  const [Canidate, setCandidate] = useState("");
  const [showWallet, setShowWallet] = useState(false);
  

  const v1 = Number(canidate1?.voteCount || 0);
  const v2 = Number(canidate2?.voteCount || 0);
  const v3 = Number(canidate3?.voteCount || 0);
  const maxVotes = Math.max(v1, v2, v3);
  const totalVotes = v1 + v2 + v3;

  const onchange = (e) => {
    setCandidate(e.target.value);
    console.log(e.target.value);
  };

  const onsubmit = (e) => {
    e.preventDefault();
    if (!Canidate) {
      window.alert("Please select a candidate before voting.");
      return;
    }
    // Show wallet popup instead of voting directly
    setShowWallet(true);
  };

  const handleConfirmVote = () => {
    setShowWallet(false);
    votecanidate(Number(Canidate));
  };

  const handleRejectVote = () => {
    setShowWallet(false);
  };

  const getCandidateName = (id) => {
    if (String(id) === "1") return canidate1.name;
    if (String(id) === "2") return canidate2.name;
    if (String(id) === "3") return canidate3.name;
    return "Unknown";
  };

  return (
    <div className="body">
      {showWallet && (
        <WalletPopup
          candidateId={Canidate}
          candidateName={getCandidateName(Canidate)}
          account={account}
          onConfirm={handleConfirmVote}
          onReject={handleRejectVote}
        />
      )}
      <h2>Election Commission of India</h2>
      <div className="total-votes-container">
        <span className="total-votes-label">Total Active Votes:</span>
        <span className="total-votes-value">{totalVotes}</span>
      </div>
      <hr
        style={{
          width: "70%",
          borderStyle: "solid",
          borderWidth: "2px",
          borderColor: "#000000",
        }}
      />
      {/* <div className="p-3 ml-auto mr-auto" style={{ width: "40%" }}>
        <div className="row ml-auto mr-auto  mb-2" style={{ width: "90%" }}>
          <div className="col">
            <p>#</p>
          </div>
          <div className="col">
            <p>Name</p>
            
          </div>
          <div className="col">
            <p>Votes</p>
          </div>
        </div>
        <hr
          style={{ width: "90%", borderStyle: "solid", borderColor: "#000000" }}
        />
        <div
          className="row ml-auto mr-auto mt-2  mb-2"
          style={{ width: "90%" }}
        >
          <div className="col">
            <p>{canidate1.id}</p>
          </div>
          
          <div className="col">
            <p>{canidate1.name}</p>
          </div>
          <div className="col">
            <p>{canidate1.voteCount}</p>
          </div>
        </div>
        <hr
          style={{ width: "90%", borderStyle: "solid", borderColor: "#000000" }}
        />
        <div
          className="row ml-auto mr-auto mt-2  mb-2"
          style={{ width: "90%" }}
        >
          <div className="col">
            <p>{canidate2.id}</p>
          </div>
          <div className="col">
            <p>{canidate2.name}</p>
          </div>
          <div className="col">
            <p>{canidate2.voteCount}</p>
          </div>
        </div>
      </div> */}
      
     




      <div className="candidate-grid">
        <div className="candidate-card">
          <img
            className="candidate-photo"
            src={require("./images/modi.jpg")}
            alt="Candidate"
          />
          <div className="candidate-info">
            <div className={`vote-count ${Number(canidate1.voteCount) < maxVotes ? "low" : ""}`}>{canidate1.voteCount}</div>
            <p className="candidate-name">{canidate1.name}</p>
          </div>
          <img
            src={require("./images/bjp.png")}
            className="party-logo"
            alt="Party"
          />
        </div>

        <div className="candidate-card">
          <img
            className="candidate-photo"
            src={require("./images/priyanka.jpg")}
            alt="Candidate"
          />
          <div className="candidate-info">
            <div className={`vote-count ${Number(canidate2.voteCount) < maxVotes ? "low" : ""}`}>{canidate2.voteCount}</div>
            <p className="candidate-name">{canidate2.name}</p>
          </div>
          <img
            src={require("./images/congress.png")}
            className="party-logo"
            alt="Party"
          />
        </div>

        <div className="candidate-card">
          <img
            className="candidate-photo"
            src={require("./images/kejriwal.jpg")}
            alt="Candidate"
          />
          <div className="candidate-info">
            <div className={`vote-count ${Number(canidate3.voteCount) < maxVotes ? "low" : ""}`}>{canidate3.voteCount}</div>
            <p className="candidate-name">{canidate3.name === "AAP" ? "CPIM" : canidate3.name}</p>
          </div>
          <img
            src={require("./images/aap.png")}
            className="party-logo"
            alt="Party"
          />
        </div>
      </div>

      <div className="vote-form my-5 mr-auto ml-auto text-left">
        <h5>Government of the people, by the people, for the people:</h5>
        <form onSubmit={onsubmit}>
          <select name="candidate" className="form-control" onChange={onchange}>
            <option defaultValue value="">
              Vote your Leader
            </option>
            <option value="1">{canidate1.name}</option>
            <option value="2">{canidate2.name}</option>
            <option value="3">{canidate3.name === "AAP" ? "CPIM" : canidate3.name}</option>
          </select>
          <button className="btn btn-primary mt-2 btn-md w-100" disabled={!Canidate}>
            Vote for{""} {Canidate}
          </button>
        </form>
      </div>

      <p className="account my-5 mr-auto ml-auto text-center" style={{ width: "70%" }}>
        Your address: <span className="font-weight-bold">{account}</span>
      </p>
      <div className="text-center">
        <img
          className="candidate-photo"
          src={require("./images/vote-symbol.jpg")}
          alt="Vote"
        />
      </div>
    </div>
  );
};

export default Body;
