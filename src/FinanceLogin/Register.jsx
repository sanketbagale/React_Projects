import React, { useState } from "react";
import axios from "axios";
import { Link, Navigate } from "react-router-dom";

function Register() {
  // states for each input
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // state for showing messages
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // create object to send
    const form = { name, email, password };

    try {
      const res = await axios.post("http://localhost:8080/api/register/add", form);
      setMessage("✅ Registered successfully: " + res.data.name);
      
      // clear form after success
      setName("");
      setEmail("");
      setPassword("");
      
    } catch (err) {
      setMessage("❌ " + (err.response?.data || "Error"));
    }
    
  }
  ;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Register Page</h2>
      <form onSubmit={handleSubmit}>
        <div>
            
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <br />
        <div>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <br />
        <div>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <br />
       
        <button className="btn btn-secondary btn-lg" type="submit">
          Submit
        </button>
        
      </form>

      {/* show response message */}
      {message && <p style={{ marginTop: "20px" }}>{message}</p>}
    </div>
  );
}

export default Register;
