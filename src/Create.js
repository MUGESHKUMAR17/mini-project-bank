import React, { useState } from "react";

function Create() {
  const [name, setName] = useState("");
  const [account, setAccount] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pin, setPin] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const createAccount = () => {
  setError("");
  setSuccess("");

  if (!name || !account || !email || !phone || !pin) {
    setError("All fields are required!");
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    setError("Enter a valid email address!");
    return;
  }

  if (!/^\d{10}$/.test(account)) {
    setError("Account number must be exactly 10 digits!");
    return;
  }

  if (!/^\d{10}$/.test(phone)) {
    setError("Phone number must be 10 digits!");
    return;
  }

  if (!/^\d{4}$/.test(pin)) {
    setError("PIN must be 4 digits!");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const exists = users.find((u) => u.account === account);

  if (exists) {
    setError("Account already exists!");
    return;
  }

  const newUser = {
    name,
    account,
    email,
    phone,
    pin,
    balance: 0,
    history: []
  };

  users.push(newUser);

  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", account);

  setSuccess("Account Created Successfully!");

  setName("");
  setAccount("");
  setEmail("");
  setPhone("");
  setPin("");
};


  return (
    <div className="create-page">
      <h3>Create Bank Account</h3>

      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
  type="text"
  placeholder="Phone Number"
  maxLength="10"
  value={phone}
  onChange={(e) => {
    const val = e.target.value.replace(/\D/g, "");
    setPhone(val);
  }}
/>


      <br /><br />

      <input
  type="text"
  placeholder="Account Number"
  value={account}
  onChange={(e) => {
    const val = e.target.value.replace(/\D/g, "");
    setAccount(val);
  }}
/>


      <br /><br />

      <input
  type="password"
  placeholder="4 Digit PIN"
  maxLength="4"
  value={pin}
  onChange={(e) => {
    const val = e.target.value.replace(/\D/g, "");
    setPin(val);
  }}
/>

      <br /><br />

      <button onClick={createAccount}>Create Account</button>
    </div>
  );
}

export default Create;
