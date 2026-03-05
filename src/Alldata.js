// import React, { useEffect, useState } from "react";

// function AllData() {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const account = localStorage.getItem("currentUser");

//     if (!account) return;

//     const users = JSON.parse(localStorage.getItem("users")) || [];

//     const found = users.find((u) => u.account === account);

//     setUser(found);
//   }, []);

//   if (!localStorage.getItem("currentUser")) {
//     return <p>Please login first</p>;
//   }

//   return (
//     <div className="container">
//       <h2>Account Details</h2>

//       {user && (
//         <div className="account-card">
//           <p><b>Name:</b> {user.name}</p>
//           <p><b>Account No:</b> {user.account}</p>
//           <p><b>Email:</b> {user.email}</p>
//           <p><b>Phone:</b> {user.phone}</p>
//           <p><b>Balance:</b> ₹{user.balance}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default AllData;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AllData() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const account = localStorage.getItem("currentUser");

    if (!account) return;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const found = users.find((u) => u.account === account);

    setUser(found);
  }, []);

  if (!localStorage.getItem("currentUser")) {
    return <p>Please login first</p>;
  }

  return (
    <div className="container">
      <h2>Account Details</h2>

      {user && (
        <div className="account-card">

          <p><b>Name:</b> {user.name}</p>
          <p><b>Account No:</b> {user.account}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Phone:</b> {user.phone}</p>
          <p><b>Balance:</b> ₹{user.balance}</p>

          <br />

          {/* ✅ View History Button */}
          <button onClick={() => navigate("/history")}>
            View Transaction History
          </button>

        </div>
      )}
    </div>
  );
}

export default AllData;
