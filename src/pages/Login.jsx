import React, { useState } from "react";
import { loginUser } from "../services/auth";
import { getCurrentUser } from "../services/api";
import "../styles/auth.css";
import { useNavigate } from "react-router-dom";

export default function Login({ toggleForm }) {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Clear any stale role/username before new login
      localStorage.removeItem("role");
      localStorage.removeItem("username");

      await loginUser(formData.username, formData.password);
      localStorage.setItem("username", formData.username);
      try {
        const me = await getCurrentUser();
        if (me?.role) {
          localStorage.setItem("role", me.role);
        } else {
          localStorage.setItem("role", "user");
        }
      } catch (e) {
        localStorage.setItem("role", "user");
      }
      navigate("/"); 
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Welcome back</h2>
        <p className="auth-lead">Sign in to continue to Travo</p>
        <form onSubmit={handleSubmit}>
          <input
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        {error && <p className="error">{error}</p>}
        <span className="toggle-link" onClick={toggleForm}>
          Don't have an account? Signup
        </span>
      </div>
    </div>
  );
}
