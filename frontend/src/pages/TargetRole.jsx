import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Reveal from "../components/Reveal";
import API_BASE_URL from "../api";

const ROLES = [
  { id: 1, title: "AI/ML Specialist", desc: "Machine learning and deep learning systems", icon: "🧠", color: "#d946ef", tags: ["Python", "ML", "DL"] },
  { id: 2, title: "Cloud Architect", desc: "Scalable cloud infrastructure", icon: "☁️", color: "#0ea5e9", tags: ["AWS/Azure/GCP", "Docker", "Kubernetes"] },
  { id: 3, title: "Security Engineer", desc: "System and data protection", icon: "🛡️", color: "#f97316", tags: ["Security", "Testing", "Cryptography"] },
  { id: 4, title: "Data Engineer", desc: "Pipelines and data infrastructure", icon: "🔋", color: "#22c55e", tags: ["SQL", "Python", "ETL"] },
  { id: 5, title: "Full-Stack Developer", desc: "Frontend and backend web apps", icon: "<>", color: "#6366f1", tags: ["JavaScript", "React", "Node.js"] },
  { id: 6, title: "Mobile Developer", desc: "Native and cross-platform apps", icon: "📱", color: "#14b8a6", tags: ["React Native", "JavaScript", "Swift"] },
  { id: 7, title: "UI/UX Designer", desc: "User-focused digital experiences", icon: "🎨", color: "#ec4899", tags: ["Figma", "Research", "Prototyping"] },
  { id: 8, title: "DevOps Engineer", desc: "Deployment and automation", icon: "⚙️", color: "#eab308", tags: ["CI/CD", "Docker", "Kubernetes"] },
  { id: 9, title: "Data Scientist", desc: "Insights from structured data", icon: "📊", color: "#3b82f6", tags: ["Python", "Statistics", "ML"] },
  { id: 10, title: "Embedded Systems Engineer", desc: "Software for hardware devices", icon: "🔌", color: "#94a3b8", tags: ["C/C++", "Microcontrollers", "RTOS"] },
  { id: 11, title: "Web3 Developer", desc: "Decentralized applications", icon: "🌐", color: "#8b5cf6", tags: ["Solidity", "JavaScript", "Smart Contracts"] },
];

export default function TargetRole() {
  const [selectedRole, setSelectedRole] = useState(null);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleAnalyze = async () => {
    const role = ROLES.find((item) => item.id === selectedRole);
    if (!role) return;

    try {
      await fetch(`${API_BASE_URL}/api/auth/update-role`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ targetRole: role.title }),
      });
    } catch (err) {
      console.error("Role save failed:", err);
    }

    navigate("/roadmap", { state: { targetRole: role.title } });
  };

  return (
    <main className="page-shell">
      <section className="shell page-stack">
        <Reveal className="page-hero page-hero--compact">
          <div>
            <div className="eyebrow-pill">Target Role</div>
            <h1>Select your target role</h1>
            <p>Choose a role to compare your skills and generate the roadmap.</p>
          </div>
          <div className="hero-summary glass-card">
            <span className="tag">Selection</span>
            <h3>{selectedRole ? ROLES.find((item) => item.id === selectedRole)?.title : "Choose a role"}</h3>
            <p>Your selected role is saved before roadmap analysis.</p>
          </div>
        </Reveal>

        <section className="role-grid">
          {ROLES.map((role, index) => (
            <Reveal
              key={role.id}
              delay={index * 45}
              className={`glass-card role-card ${selectedRole === role.id ? "role-card--selected" : ""}`.trim()}
            >
              <button type="button" className="role-card__button" onClick={() => setSelectedRole(role.id)}>
                <div className="role-card__icon" style={{ boxShadow: `0 0 0 1px ${role.color}40 inset`, color: role.color }}>
                  {role.icon}
                </div>
                <div className="role-card__content">
                  <h3>{role.title}</h3>
                  <p>{role.desc}</p>
                  <div className="role-card__tags">
                    {role.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </section>

        <Reveal className="center-actions">
          <button className="btn btn-primary btn-large" disabled={!selectedRole} onClick={handleAnalyze}>
            Analyze My Skills
          </button>
        </Reveal>
      </section>
    </main>
  );
}
