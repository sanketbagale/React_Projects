// src/Login.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    alert(`Email: ${email}, Password: ${password}`);           // later you can send this data to backend with axios
     try{
     const res = await axios.post("http://localhost:8080/api/auth/login", {
        email,
        password,
      });

      // res.data is user object (without password)
      setMessage("✅ Login successful. Welcome " + res.data.name);

      // Save user info (or token) for later use
      localStorage.setItem("user", JSON.stringify(res.data));
    }catch (err) {
      if (err.response && err.response.status === 401) {
        setMessage("❌ Invalid credentials");
      } else {
        setMessage("❌ Login failed: " + (err.response?.data || err.message));
      }
    }   
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Login Page</h2>
      <form onSubmit={handleSubmit}>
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
        <Link to="/mainfinance">
        <button className="btn btn-secondary btn-lg" type="Submit">Submit</button>
        </Link>
      </form>
    </div>
  );
}

export default Login;
