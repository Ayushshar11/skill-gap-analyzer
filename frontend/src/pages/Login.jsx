import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_BASE_URL from "../api";
import ConstellationBackground from "../components/ConstellationBackground";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.token);
        navigate("/dashboard");
        window.location.reload();
      } else {
        alert(data.message || "Login failed. Please check your credentials.");
      }
    } catch (err) {
      console.error("Login Error:", err);
      alert("Server error. Please make sure your backend is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">
      <ConstellationBackground className="auth-page__canvas" />
      <div className="auth-page__aurora" />
      <div className="shell auth-layout auth-layout--compact">
        <div className="auth-copy glass-card auth-copy--compact">
          <div className="eyebrow-pill">Secure access</div>
          <h1>Welcome back.</h1>
          <p>Sign in to continue your skill analysis and roadmap workflow.</p>
        </div>

        <div className="auth-card glass-card">
          <div className="eyebrow-pill">Login</div>
          <h2>Sign in</h2>
          <p className="section-copy">Use your existing account details.</p>

          <form onSubmit={handleLogin} className="form-stack">
            <label className="input-group">
              <span>Email address</span>
              <input
                type="email"
                placeholder="Enter your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label className="input-group">
              <span>Password</span>
              <input
                type="password"
                placeholder="Enter your password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>

            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? "Authenticating..." : "Login"}
            </button>
          </form>

          <p className="auth-footer-text">
            Don&apos;t have an account? <Link to="/signup">Create one</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
