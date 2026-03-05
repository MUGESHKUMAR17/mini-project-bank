import React, { useEffect, useState } from "react";

function History() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(data);
  }, []);

  return (
    <div className="container">
      <h2>Transaction History</h2>

      {users.length === 0 ? (
        <p>No Records Found</p>
      ) : (
        users.map((user, index) => (
          <div key={index} className="user-box">
            <h3>{user.name}</h3>
            <p>Account: {user.account}</p>
            <p>Phone: {user.phone}</p>

            {user.history.length === 0 ? (
              <p>No Transactions</p>
            ) : (
              user.history.map((h, i) => (
                <div key={i} className="history-card">
                  <p><b>Type:</b> {h.type}</p>
                  <p><b>Amount:</b> ₹{h.amount}</p>
                  <p><b>Date:</b> {h.date}</p>
                </div>
              ))
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default History;


// import React, { useEffect, useState } from "react";

// function History() {
//   const [transactions, setTransactions] = useState([]);

//   useEffect(() => {
//     const account = localStorage.getItem("currentUser");
//     const users = JSON.parse(localStorage.getItem("users")) || [];

//     const foundUser = users.find((u) => u.account === account);

//     if (foundUser && foundUser.transactions) {
//       setTransactions(foundUser.transactions);
//     }
//   }, []);

//   // ✅ Download Function
//   const downloadHistory = () => {
//     if (transactions.length === 0) {
//       alert("No transactions to download");
//       return;
//     }

//     let csvContent = "Date,Type,Amount,Balance\n";

//     transactions.forEach((t) => {
//       csvContent += `${t.date},${t.type},${t.amount},${t.balance}\n`;
//     });

//     const blob = new Blob([csvContent], { type: "text/csv" });
//     const url = window.URL.createObjectURL(blob);

//     const link = document.createElement("a");
//     link.href = url;
//     link.download = "transaction_history.csv";
//     link.click();
//   };

//   return (
//     <div className="container">
//       <h2>Transaction History</h2>

//       {/* ✅ Download Button */}
//       <button onClick={downloadHistory}>
//         Download History
//       </button>

//       <br /><br />

//       {transactions.length === 0 ? (
//         <p>No transactions found</p>
//       ) : (
//         <table border="1">
//           <thead>
//             <tr>
//               <th>Date</th>
//               <th>Type</th>
//               <th>Amount</th>
//               <th>Balance</th>
//             </tr>
//           </thead>
//           <tbody>
//             {transactions.map((t, index) => (
//               <tr key={index}>
//                 <td>{t.date}</td>
//                 <td>{t.type}</td>
//                 <td>₹{t.amount}</td>
//                 <td>₹{t.balance}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// }

// export default History;


// import React, { useEffect, useState } from "react";
// import jsPDF from "jspdf";
// import "jspdf-autotable";

// function History() {
//   const [transactions, setTransactions] = useState([]);
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const account = localStorage.getItem("currentUser");
//     const users = JSON.parse(localStorage.getItem("users")) || [];

//     const foundUser = users.find((u) => u.account === account);

//     if (foundUser) {
//       setUser(foundUser);
//       setTransactions(foundUser.transactions || []);
//     }
//   }, []);

//   // ✅ PDF Download Function
//   const downloadPDF = () => {
//     if (transactions.length === 0) {
//       alert("No transactions available");
//       return;
//     }

//     const doc = new jsPDF();

//     doc.setFontSize(16);
//     doc.text("Transaction History", 14, 20);

//     doc.setFontSize(12);
//     doc.text(`Name: ${user.name}`, 14, 30);
//     doc.text(`Account: ${user.account}`, 14, 37);
//     doc.text(`Phone: ${user.phone}`, 14, 44);

//     const tableColumn = ["Type", "Amount", "Date"];
//     const tableRows = [];

//     transactions.forEach((t) => {
//       const rowData = [
//         t.type,
//         `₹${t.amount}`,
//         t.date
//       ];
//       tableRows.push(rowData);
//     });

//     doc.autoTable({
//       head: [tableColumn],
//       body: tableRows,
//       startY: 55,
//     });

//     doc.save("transaction_history.pdf");
//   };

//   return (
//     <div className="container">
//       <h2>Transaction History</h2>

//       {/* ✅ Download Button */}
//       <button onClick={downloadPDF} className="btn btn-primary">
//         Download PDF
//       </button>

//       <br /><br />

//       {transactions.length === 0 ? (
//         <p>No transactions found</p>
//       ) : (
//         transactions.map((t, index) => (
//           <div key={index} className="history-card">
//             <p><b>Type:</b> {t.type}</p>
//             <p><b>Amount:</b> ₹{t.amount}</p>
//             <p><b>Date:</b> {t.date}</p>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

// export default History;
