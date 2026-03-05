import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [account, setAccount] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    setError("");

    if (!account || !pin) {
      setError("All fields required!");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.account === account && u.pin === pin
    );

    if (!user) {
      setError("Invalid Account or PIN!");
      return;
    }

    localStorage.setItem("currentUser", account);

    alert("Login Successful!");

    navigate("/alldata");
  };

  return (
    <div className="container">
      <h2>Login</h2>

      {error && <p className="error">{error}</p>}

      <input
        type="text"
        placeholder="Account Number"
        value={account}
        onChange={(e) => setAccount(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter PIN"
        maxLength="4"
        value={pin}
        onChange={(e) => setPin(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
