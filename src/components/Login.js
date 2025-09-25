import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "./API";

const Login = () => {
  const [role, setRole] = useState("STUDENT");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const payload = { role, identifier, password };
      const response = await api.post("/login", payload);
      alert(`Welcome ${response.data.name}`);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert(err.response?.data || "Login failed!");
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label>Role:</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="STUDENT">Student</option>
            <option value="TEACHER">Teacher</option>
          </select>
        </div>
        <div className="form-group">
          <label>{role === "TEACHER" ? "Email:" : "Reg No:"}</label>
          <input
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Login</button>
      </form>
      <p>
        <Link to="/forgot-password">Forgot Password?</Link>
      </p>
      <p>
        <Link to="/register">Register</Link>
      </p>
    </div>
  );
};

export default Login;
