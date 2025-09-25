import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "./API";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const handleForgot = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/forgot-password", { email });
      alert(response.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data || "Request failed!");
    }
  };

  return (
    <div className="form-container">
      <h2>Forgot Password</h2>
      <form onSubmit={handleForgot}>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <button type="submit">Send Reset Link</button>
      </form>
      <p>
        <Link to="/">Back to Login</Link>
      </p>
    </div>
  );
};

export default ForgotPassword;
