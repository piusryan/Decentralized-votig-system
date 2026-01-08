import React from 'react'

const Navbar = ({ account, onLogout, onShowTx, onShowVote }) => {
    return (
        <nav className="navbar navbar-dark bg-dark shadow mb-10">
      <p className="navbar-brand my-auto">
        <img
          src={require("./images/ECIlogo.jpg")}
          alt="ECI"
          style={{ height: 28, marginRight: 8, verticalAlign: "middle" }}
        />
        <img
          src={require("./images/lionemblem.jpg")}
          alt="Emblem"
          style={{ height: 28, marginRight: 8, verticalAlign: "middle" }}
        />
        Decentralized Voting Application
      </p>
      <ul className="navbar-nav">
         <li className="nav-item text-white"> {account} </li>
         <li className="nav-item">
           <button
             className="btn btn-sm btn-outline-light ml-2"
             onClick={onShowVote}
           >
             Voting
           </button>
         </li>
         <li className="nav-item">
           <button
             className="btn btn-sm btn-outline-light ml-2"
             onClick={onShowTx}
           >
             Transactions
           </button>
         </li>
         <li className="nav-item">
           <button
             className="btn btn-sm btn-outline-light ml-2"
             onClick={onLogout}
           >
             Switch Account
           </button>
         </li>
      </ul>
    </nav>
    )
}

export default Navbar
