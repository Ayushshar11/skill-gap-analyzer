import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import JobBoard from "../components/JobBoard";
import Reveal from "../components/Reveal";
import API_BASE_URL from "../api";

export default function Dashboard() {
  const navigate = useNavigate();
  const [userProfile, setUserProfile] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchUser = async () => {
      if (!token) {
        navigate("/login");
        return;
      }
      try {
        const res = await fetch(`${API_BASE_URL}/api/auth/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setUserProfile(data);
      } catch (err) {
        console.error("Profile Fetch Error:", err);
      }
    };

    fetchUser();
  }, [token, navigate]);

  const cards = [
    {
      title: userProfile?.targetRole || "Not set",
      subtitle: "Target role",
      description: "Choose your career target.",
      action: "Choose Role",
      link: "/target-role",
    },
    {
      title: `${userProfile?.skills?.length || 0}`,
      subtitle: "Tracked skills",
      description: "Manage your skill inventory.",
      action: "Manage Skills",
      link: "/skills",
    },
    {
      title: userProfile?.skills?.length ? "Ready" : "Waiting",
      subtitle: "Roadmap",
      description: "Generate your next plan.",
      action: "Open Roadmap",
      link: "/roadmap",
    },
  ];

  return (
    <main className="page-shell">
      <section className="shell page-stack">
        <Reveal className="page-hero page-hero--compact">
          <div>
            <div className="eyebrow-pill">Dashboard</div>
            <h1>Your career workspace</h1>
            <p>Access profile, skills, roadmap, and jobs from one dashboard.</p>
          </div>
          <div className="hero-summary glass-card">
            <span className="tag">Profile</span>
            <h3>{userProfile?.name || userProfile?.email || "Skill Gap Analyzer User"}</h3>
            <p>{userProfile?.email || "Your account summary appears here after login."}</p>
          </div>
        </Reveal>

        <section className="dashboard-grid dashboard-grid--top">
          {cards.map((card, index) => (
            <Reveal key={card.subtitle} delay={index * 80} className="glass-card dashboard-stat-card">
              <p>{card.subtitle}</p>
              <h2>{card.title}</h2>
              <span>{card.description}</span>
              <button className="btn btn-secondary btn-small" onClick={() => navigate(card.link)}>{card.action}</button>
            </Reveal>
          ))}
        </section>

        <section className="dashboard-bento dashboard-bento--clean">
          <Reveal className="glass-card dashboard-widget dashboard-widget--profile">
            <div className="panel-head">
              <div>
                <div className="eyebrow-pill">Profile</div>
                <h3>Overview</h3>
              </div>
            </div>
            <div className="profile-preview-grid">
              <div className="mini-info-card">
                <span>Target Role</span>
                <strong>{userProfile?.targetRole || "Not set"}</strong>
              </div>
              <div className="mini-info-card">
                <span>Skills Added</span>
                <strong>{userProfile?.skills?.length || 0}</strong>
              </div>
            </div>
            <div className="panel-actions">
              <button className="btn btn-primary" onClick={() => navigate("/target-role")}>Update Role</button>
              <button className="btn btn-secondary" onClick={() => navigate("/profile")}>View Profile</button>
            </div>
          </Reveal>

          <Reveal delay={80} className="glass-card dashboard-widget">
            <div className="panel-head">
              <div>
                <div className="eyebrow-pill">Resume</div>
                <h3>Upload and extract</h3>
              </div>
            </div>
            <p className="section-copy">Upload your PDF and auto-fill skills.</p>
            <button className="btn btn-primary" onClick={() => navigate("/skills")}>Open Skills</button>
          </Reveal>

          <Reveal delay={140} className="glass-card dashboard-widget">
            <div className="panel-head">
              <div>
                <div className="eyebrow-pill">Roadmap</div>
                <h3>See next actions</h3>
              </div>
            </div>
            <p className="section-copy">Generate your role-based roadmap.</p>
            <button className="btn btn-secondary" onClick={() => navigate("/roadmap")}>Open Roadmap</button>
          </Reveal>
        </section>

        <Reveal>
          <JobBoard targetRole={userProfile?.targetRole || "Full-Stack Developer"} />
        </Reveal>
      </section>
    </main>
  );
}
