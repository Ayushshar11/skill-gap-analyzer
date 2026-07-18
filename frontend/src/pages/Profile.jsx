import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Reveal from "../components/Reveal";
import API_BASE_URL from "../api";

export default function Profile() {
  const [mySkills, setMySkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchSkills = async () => {
    if (!token) return navigate("/login");
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setMySkills(data.skills || []);
    } catch (err) {
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleDeleteSkill = async (skillName) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/delete-skill/${encodeURIComponent(skillName)}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        setMySkills((prev) => prev.filter((item) => item.name !== skillName));
      } else {
        alert("Failed to delete skill from database. Check backend terminal.");
      }
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Network error: Backend unreachable.");
    }
  };

  if (loading) {
    return (
      <main className="page-shell">
        <section className="shell loading-shell">
          <div className="glass-card loading-card">
            <div className="eyebrow-pill">Profile</div>
            <h2>Loading profile...</h2>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <section className="shell page-stack">
        <Reveal className="page-hero page-hero--compact">
          <div>
            <div className="eyebrow-pill">Profile</div>
            <h1>Saved skills</h1>
            <p>Review and manage the skills stored in your profile.</p>
          </div>
          <div className="hero-summary glass-card">
            <span className="tag">Total Skills</span>
            <h3>{mySkills.length}</h3>
            <p>Keep your profile clean and updated.</p>
          </div>
        </Reveal>

        <Reveal className="glass-card profile-panel">
          {mySkills.length === 0 ? (
            <div className="empty-card empty-card--large">
              <h3>No skills yet</h3>
              <p>Start by adding skills or parsing your resume.</p>
              <button className="btn btn-primary" onClick={() => navigate("/skills")}>Add Skills</button>
            </div>
          ) : (
            <div className="profile-skill-list">
              {mySkills.map((item, index) => (
                <div key={`${item.name}-${index}`} className="profile-skill-row">
                  <div>
                    <strong>{item.name}</strong>
                    <span>Level {item.level}</span>
                  </div>
                  <button type="button" className="danger-action" onClick={() => handleDeleteSkill(item.name)}>Delete</button>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </section>
    </main>
  );
}
