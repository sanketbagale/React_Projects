import React, { useEffect, useState } from "react";
import axios from "axios";
import HomePage from "./FinanceLogin/Home";
import "./App.css";
import Login from "./FinanceLogin/Login";
import Home from "./FinanceLogin/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./FinanceLogin/Register";
import MainFinance from "./FinanceLogin/MainFinance";
function App() {
  return(
  <div>
     
      
       <Router>
      <Routes>
        <Route path="/" element={<Home />} />   {/* Home Page */}
        <Route path="/login" element={<Login />} /> {/* Login Page */}
        <Route path="/register" element={<Register/>} /> {/** Register Page */}
        <Route path="/mainfinance" element={<MainFinance/>}/>  {/** MainFinance Page */}
      </Routes>
    </Router>
  </div>
  );
  
}

export default App;

