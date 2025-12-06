// src/Finance.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

function Finance() {
  const [discription, setDiscription] = useState("");
  const [amount, setAmount] = useState("");
  const [date,setDate]=useState("");
  const [data, setData] = useState([]);

  const api = axios.create({
  baseURL: "http://localhost:8080", // Spring Boot backend
  });
  // fetch data on load
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await api.get("/getdata");
    console.log(res.data);
    setData(res.data);
  };

  const handleSubmit = async (e) => {
    //e.preventDefault();
    await api.post("/adddata", { discription, amount ,date });
    setDiscription("");
    setAmount("");
    setDate("");
    setData("");
    fetchData([]); // refresh table
  };

  const handleDelete = async (id) => {
    await api.delete(`/delet/${id}`);
    fetchData();
  };

  const handleUpdate = async (id) => {
    const newDiscription = prompt("Enter new iteam:");
    const newAmount = prompt("Enter new amount:");
    if (newDiscription && newAmount) {
      await api.put(`/update/${id}`, { discription: newDiscription, amount: newAmount });
      fetchData();
    }
  };

  return (
    <div className="container mt-5">
      <h2>Finance Management</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mb-4">
        <input
          type="text"
          placeholder="Enter iteam"
          value={discription}
          onChange={(e) => setDiscription(e.target.value)}
          required
        />{" "}
        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />{" "}
        <input
          type="date"
          placeholder="Enter date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />{" "}
        <button className="btn btn-success" type="submit">
          Add
        </button>
        
        
      </form>

      {/* Data Table */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.discription}</td>
              <td>{item.amount}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => handleUpdate(item.id)}
                >
                  Update
                </button>{" "}
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
       
        {/* <h5>Calculate total amount </h5> */}
       <button className="btn btn-success" type="Calculate Total" >
          Calculate total amount
       </button>
    </div>
  );
}

export default Finance;
