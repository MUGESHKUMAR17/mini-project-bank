import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Nav from "./Nav";
import Home from "./Home";
import Create from "./Create";
import Login from "./Login"
import Deposit from "./Deposit";
import Withdraw from "./Withdraw";
import AllData from "./Alldata";
import History from "./History";

function App() {
  return (
    <Router>
      <Nav />

    <Routes>
       <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/create" element={<Create />} />
      <Route path="/deposit" element={<Deposit />} />
      <Route path="/withdraw" element={<Withdraw />} />
      <Route path="/alldata" element={<AllData />} />
      <Route path="/history" element={<History />} />
    </Routes>
    </Router>
  );
}

export default App;
