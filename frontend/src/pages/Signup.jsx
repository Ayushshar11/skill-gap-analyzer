import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_BASE_URL from "../api";
import ConstellationBackground from "../components/ConstellationBackground";

export default function Signup() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.token);
        navigate("/dashboard");
      } else {
        alert(data.message || "Authentication failed.");
      }
    } catch (err) {
      console.error("Signup Error:", err);
      alert("Unable to connect to the authentication server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="auth-page">
      <ConstellationBackground className="auth-page__canvas" />
      <div className="auth-page__aurora auth-page__aurora--alt" />
      <div className="shell auth-layout auth-layout--compact">
        <div className="auth-copy glass-card auth-copy--compact">
          <div className="eyebrow-pill">Create account</div>
          <h1>Create your workspace.</h1>
          <p>Sign up to upload your resume, track skills, and generate your roadmap.</p>
        </div>

        <div className="auth-card glass-card">
          <div className="eyebrow-pill">Signup</div>
          <h2>Create account</h2>
          <p className="section-copy">Start with your basic details.</p>

          <form onSubmit={handleSignup} className="form-stack">
            <label className="input-group">
              <span>Full name</span>
              <input
                type="text"
                placeholder="Enter your full name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </label>

            <label className="input-group">
              <span>Email address</span>
              <input
                type="email"
                placeholder="Enter your email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </label>

            <label className="input-group">
              <span>Password</span>
              <input
                type="password"
                placeholder="Create a password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </label>

            <button type="submit" className="btn btn-primary btn-block" disabled={isSubmitting}>
              {isSubmitting ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="auth-footer-text">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
