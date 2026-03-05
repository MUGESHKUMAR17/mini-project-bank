// import { Link, useNavigate } from "react-router-dom";

// function Nav() {
//   const navigate = useNavigate();

//   const logout = () => {
//     localStorage.removeItem("currentUser");
//     alert("Logged out!");
//     navigate("/login");
//   };

//   return (
//     <div className="nav">
//       <ul className="Head">

//         <li><Link to="/">Home</Link></li>

//         <li><Link to="/login">Login</Link></li>

//         <li><Link to="/create">Create Account</Link></li>

//         <li><Link to="/deposit">Deposit</Link></li>

//         <li><Link to="/withdraw">Withdraw</Link></li>

//         <li><Link to="/alldata">Account Details</Link></li>

//         <li><Link to="/history">History</Link></li>

//         <li>
//           <button onClick={logout}>Logout</button>
//         </li>

//       </ul>
//     </div>
//   );
// }

// export default Nav;

import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

function Nav() {
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState("");

  // Run when route changes (after login redirect)
  useEffect(() => {
    const account = localStorage.getItem("currentUser");

    if (account) {
      const users = JSON.parse(localStorage.getItem("users")) || [];

      const user = users.find((u) => u.account === account);

      if (user) {
        setUsername(user.name);
      }
    } else {
      setUsername("");
    }
  }, [location]); // 👈 Important

  const logout = () => {
    localStorage.removeItem("currentUser");
    alert("Logged out!");
    navigate("/login");
  };

  return (
    <div className="nav">
      <ul className="Head">

        <li><Link to="/">Home</Link></li>
        {/* Username */}
        {username && (
          <li style={{ color: "white", fontWeight: "bold" }}>
            Welcome, {username}
          </li>
        )}

        {!username && <li><Link to="/login">Login</Link></li>}
        {!username && <li><Link to="/create">Create Account</Link></li>}

        {username && <li><Link to="/deposit">Deposit</Link></li>}
        {username && <li><Link to="/withdraw">Withdraw</Link></li>}
        {username && <li><Link to="/alldata">Account Details</Link></li>}
        {/* {username && <li><Link to="/history">History</Link></li>} */}

        

        {/* Logout */}
        {username && (
          <li>
            <button onClick={logout}>Logout</button>
          </li>
        )}

      </ul>
    </div>
  );
}

export default Nav;
