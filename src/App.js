import React, { useEffect, useState } from "react";
import Web3 from "web3";
import Electionabi from "./contracts/Election.json";
import Navbar from "./Navbar";
import Body from "./Body";
import Auth from "./Auth";
import { ensureLocalWallet, clearLocalWallet } from "./wallet";
import { addTx } from "./txStore";
import Transactions from "./Transactions";
function App() {
  useEffect(() => {
    const init = async () => {
      await loadWeb3();
      await LoadBlockchaindata();
    };
    init();
  }, []);

  

  const [Currentaccount, setCurrentaccount] = useState("");
  const [loader, setloader] = useState(true);
  const [Electionsm, SetElectionsm] = useState();
  const [Candidate1, setCandidate1] = useState();
  const [Candidate2, setCandidate2] = useState();
  const [Candidate3, setCandidate3] = useState();
  const [Accounts, setAccounts] = useState([]);
  const [PrivateKey, setPrivateKey] = useState("");
  const [View, setView] = useState("vote");
  const loadWeb3 = async () => {
    if (window.ethereum) {
      window.web3 = new Web3(window.ethereum);
      await window.ethereum.request({ method: "eth_requestAccounts" });
    } else if (window.web3) {
      window.web3 = new Web3(window.web3.currentProvider);
    } else {
      window.web3 = new Web3("http://127.0.0.1:7545");
    }
  };

  const LoadBlockchaindata = async () => {
    setloader(true);
    const web3 = window.web3;

    const accounts = await web3.eth.getAccounts();
    setAccounts(accounts);
    const networkId = await web3.eth.net.getId();
    console.log("Connected networkId:", networkId);

    const networkData = Electionabi.networks[networkId];

    if (networkData) {
      const election = new web3.eth.Contract(
        Electionabi.abi,
        networkData.address
      );
      const canidate1 = await election.methods.candidates(1).call();
      // const canidate1id = canidate1.id;
      // const canidate1name = canidate1.name;
      // const canidate1votecount = canidate1.voteCount;
      const canidate2 = await election.methods.candidates(2).call();
      // const canidate2id = canidate1.id;
      // const canidate2name = canidate2.name;
      // const canidate2votecount = canidate2.voteCount;
      const canidate3 = await election.methods.candidates(3).call();
      setCandidate1(canidate1);
      setCandidate2(canidate2);
      setCandidate3(canidate3);
      SetElectionsm(election);

      // Listen for election updates
      try {
        election.events.electionupdates({})
          .on('data', async (event) => {
            console.log("Election update received!", event);
            // Refresh candidate data
            const c1 = await election.methods.candidates(1).call();
            const c2 = await election.methods.candidates(2).call();
            const c3 = await election.methods.candidates(3).call();
            setCandidate1(c1);
            setCandidate2(c2);
            setCandidate3(c3);
          })
          .on('error', console.error);
      } catch (error) {
        console.warn("Could not subscribe to events:", error);
      }

      setloader(false);
    } else {
      window.alert("the smart contract is not deployed current network");
    }
  };

  const handleAuth = ({ address, privateKey }) => {
    // Check if address has been used before
    const usedLogins = JSON.parse(localStorage.getItem("used_logins") || "[]");
    if (usedLogins.includes(address.toLowerCase())) {
      window.alert("This address has already been used to login. Access denied.");
      return;
    }

    const acct = ensureLocalWallet(window.web3, privateKey);
    if (acct.address.toLowerCase() !== address.toLowerCase()) {
      window.alert("Address does not match private key.");
      return;
    }

    // Mark address as used
    usedLogins.push(address.toLowerCase());
    localStorage.setItem("used_logins", JSON.stringify(usedLogins));

    setCurrentaccount(acct.address);
    setPrivateKey(privateKey);
  };

  const logout = () => {
    clearLocalWallet(window.web3);
    setCurrentaccount("");
    setPrivateKey("");
    setView("vote");
  };

  const votecanidate = async (canidateid) => {
    try {
      setloader(true);
      const netId = await window.web3.eth.net.getId();
      const baseOpts = { from: Currentaccount };
      const sendOpts = baseOpts;

      // Check balance before transaction
      const balance = await window.web3.eth.getBalance(Currentaccount);
      if (Number(balance) <= 0) {
        window.alert("Your account has 0 ETH. You need ETH to pay for transaction fees (gas).");
        setloader(false);
        return;
      }


      // Verify candidate exists and simulate call to surface revert reason
      const candidate = await Electionsm.methods.candidates(canidateid).call();
      if (!candidate || Number(candidate.id) === 0) {
        window.alert("Invalid candidate. Please select a valid candidate.");
        setloader(false);
        return;
      }
      await Electionsm.methods.vote(canidateid).call(sendOpts);

      const gas = await Electionsm.methods.vote(canidateid).estimateGas(sendOpts);
      await Electionsm.methods
        .vote(canidateid)
        .send({ ...sendOpts, gas })
        .on("receipt", (rcpt) => {
          addTx({
            hash: rcpt.transactionHash,
            from: Currentaccount,
            candidateId: canidateid,
            networkId: netId,
            timestamp: Date.now(),
            status: "confirmed",
          });
        });
    } catch (err) {
      // Handle explicit MetaMask user rejection
      const msgText = typeof err?.message === "string" ? err.message : "";
      const userRejected =
        err?.code === 4001 ||
        msgText.includes("User denied") ||
        msgText.includes("User rejected") ||
        err?.cause === "rejectAllApprovals";
      if (userRejected) {
        window.alert("Transaction rejected by wallet. Please confirm to proceed.");
        console.warn("User rejected transaction:", err);
        setloader(false);
        return;
      }
      const msg =
        err && err.message
          ? err.message
          : "Transaction failed. Please try again.";
      window.alert(msg);
      console.error(err);
    } finally {
      setloader(false);
    }
  };

  if (!Currentaccount) {
    return <Auth accounts={Accounts} onSubmit={handleAuth} />;
  }
  if (loader) {
    return <div>loading ..</div>;
  }

  return (
    <div>
      <Navbar
        account={Currentaccount}
        onLogout={logout}
        onShowVote={() => setView("vote")}
        onShowTx={() => setView("tx")}
      />
      {View === "vote" ? (
        <Body
          canidate1={Candidate1}
          canidate2={Candidate2}
          canidate3={Candidate3}
          votecanidate={votecanidate}
          account={Currentaccount}
        />
      ) : (
        <Transactions />
      )}
      <div className="ui divided unstackable items main"></div>;

    </div>
  );
}

export default App;
