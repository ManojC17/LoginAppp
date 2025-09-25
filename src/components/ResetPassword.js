import React, { useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import api from "./API";

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();
    if (!token) {
      alert("Invalid reset link!");
      return;
    }
    try {
      const response = await api.post("/reset-password", { token, newPassword: password });
      alert(response.data);
      navigate("/");
    } catch (err) {
      console.error(err);
      alert(err.response?.data || "Reset failed!");
    }
  };

  return (
    <div className="form-container">
      <h2>Reset Password</h2>
      <form onSubmit={handleReset}>
        <div className="form-group">
          <label>New Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Reset Password</button>
      </form>
      <p>
        <Link to="/">Back to Login</Link>
      </p>
    </div>
  );
};

export default ResetPassword;
