// src/Home.jsx
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>FINANCE MANAGEMENT</h1>
      <Link to="/login">
        <button className="btn btn-primary btn-lg">Login</button>
      </Link>
      <Link to="/register">
         <button className="btn btn-primary btn-lg " >Register</button>
      </Link>
    </div>
  );
}

export default Home;
