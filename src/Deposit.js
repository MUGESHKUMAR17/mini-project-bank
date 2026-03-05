// import React, { useState } from "react";

// function Deposit() {
//   const [account, setAccount] = useState("");
//   const [amount, setAmount] = useState("");

//   const handleDeposit = () => {
//     if (!account || !amount) {
//       alert("Fill all fields");
//       return;
//     }

//     let users = JSON.parse(localStorage.getItem("users")) || [];

//     const user = users.find((u) => u.account === account);

//     if (!user) {
//       alert("Account not found!");
//       return;
//     }

//     user.balance += Number(amount);

//     user.history.push({
//       type: "Deposit",
//       amount,
//       date: new Date().toLocaleString()
//     });

//     localStorage.setItem("users", JSON.stringify(users));

//     alert("Deposit Successful!");

//     setAccount("");
//     setAmount("");
//   };

//   return (
//     <div className="container">
//       <h2>Deposit</h2>

//       <input
//         type="text"
//         placeholder="Account Number"
//         value={account}
//         onChange={(e) => setAccount(e.target.value)}
//       />

//       <br /><br />

//       <input
//         type="number"
//         placeholder="Enter Amount"
//         value={amount}
//         onChange={(e) => setAmount(e.target.value)}
//       />

//       <br /><br />

//       <button onClick={handleDeposit}>Deposit</button>
//     </div>
//   );
// }

// export default Deposit;

import React, { useState } from "react";

function Deposit() {
  const [amount, setAmount] = useState("");

  // Get logged in user
  const account = localStorage.getItem("currentUser");

  const handleDeposit = () => {
    if (!amount) {
      alert("Enter amount");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find((u) => u.account === account);

    if (!user) {
      alert("User not found!");
      return;
    }

    user.balance += Number(amount);

    user.history.push({
      type: "Deposit",
      amount,
      date: new Date().toLocaleString(),
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Deposit Successful!");

    setAmount("");
  };

  return (
    <div className="container">
      <h2>Deposit</h2>

      <p>
        <b>Account Number:</b> {account}
      </p>

      <input
        type="number"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleDeposit}>Deposit</button>
    </div>
  );
}

export default Deposit;
