import React from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="form-container">
      <h2>Dashboard</h2>
      <p>Welcome! You are logged in.</p>
      <Link to="/">Logout</Link>
    </div>
  );
};

export default Dashboard;
