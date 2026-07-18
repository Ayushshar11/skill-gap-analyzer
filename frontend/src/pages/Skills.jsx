import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ResumeUpload from "../components/ResumeUpload";
import Reveal from "../components/Reveal";
import API_BASE_URL from "../api";

const SKILL_DATABASE = [
  "Python", "JavaScript", "TypeScript", "Express", "Spring", "PostgreSQL", "GCP",
  "Deep Learning", "Responsive Design", "APIs", "Java", "Vue.js", "Node.js", "Django",
  "React", "Angular", "HTML", "CSS", "SQL", "Docker", "AWS", "Embedded C", "Microcontrollers",
];

export default function Skills() {
  const [skill, setSkill] = useState("");
  const [level, setLevel] = useState(3);
  const [mySkills, setMySkills] = useState([]);
  const [selectedChip, setSelectedChip] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchSkills = async () => {
    if (!token) {
      navigate("/login");
      return;
    }
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
        return;
      }
      const data = await res.json();
      setMySkills(data.skills || []);
    } catch (err) {
      console.error("Fetch Error:", err);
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
        alert("Failed to delete skill. Restart your backend server.");
      }
    } catch (err) {
      console.error("Delete Error:", err);
      alert("Network Error: Cannot connect to server.");
    }
  };

  useEffect(() => {
    const input = skill.trim().toLowerCase();
    if (input.length > 0) {
      const filtered = SKILL_DATABASE.filter(
        (item) => item.toLowerCase().includes(input)
          && !mySkills.some((existing) => existing.name.toLowerCase() === item.toLowerCase())
      );
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [skill, mySkills]);

  const handleAddSkill = async (e) => {
    if (e) e.preventDefault();
    const skillName = selectedChip || skill;
    const safeLevel = Math.min(5, Math.max(1, Number(level) || 1));

    if (!skillName || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/add-skill`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name: skillName.trim(), level: safeLevel }),
      });

      if (res.ok) {
        setSkill("");
        setSelectedChip(null);
        setSuggestions([]);
        setLevel(3);
        await fetchSkills();
      } else if (res.status === 401) {
        navigate("/login");
      } else {
        const errData = await res.json();
        alert(errData.message || "Failed to add skill");
      }
    } catch (err) {
      console.error("Add Skill Error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="page-shell">
      <section className="shell page-stack">
        <Reveal className="page-hero page-hero--compact">
          <div>
            <div className="eyebrow-pill">Skills</div>
            <h1>Skill assessment</h1>
            <p>Add skills, upload your resume, and keep levels updated.</p>
          </div>
          <div className="hero-summary glass-card">
            <span className="tag">Inventory</span>
            <h3>{mySkills.length} skills tracked</h3>
            <p>Manual skill levels stay between 1 and 5.</p>
          </div>
        </Reveal>

        <Reveal>
          <ResumeUpload onSkillsSaved={(skills) => setMySkills(skills)} />
        </Reveal>

        <div className="two-column-layout">
          <Reveal className="glass-card form-panel">
            <div className="panel-head">
              <div>
                <div className="eyebrow-pill">Add Skill</div>
                <h3>Manual entry</h3>
              </div>
            </div>

            <form onSubmit={handleAddSkill} className="form-stack">
              <label className="input-group">
                <span>Skill name</span>
                <input
                  type="text"
                  placeholder="Search or enter a skill"
                  value={skill}
                  onChange={(e) => {
                    setSkill(e.target.value);
                    setSelectedChip(null);
                  }}
                />
              </label>

              {suggestions.length > 0 && (
                <div className="chip-cloud">
                  {suggestions.slice(0, 8).map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`chip ${selectedChip === item ? "chip--active" : ""}`.trim()}
                      onClick={() => setSelectedChip(item)}
                    >
                      {selectedChip === item ? `✓ ${item}` : item}
                    </button>
                  ))}
                </div>
              )}

              <label className="input-group">
                <span>Proficiency level</span>
                <select value={level} onChange={(e) => setLevel(Math.min(5, Math.max(1, Number(e.target.value) || 1)))}>
                  <option value="1">1. Beginner</option>
                  <option value="2">2. Elementary</option>
                  <option value="3">3. Intermediate</option>
                  <option value="4">4. Advanced</option>
                  <option value="5">5. Expert</option>
                </select>
              </label>

              <button className="btn btn-primary btn-block" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Adding..." : "Add Skill"}
              </button>
            </form>
          </Reveal>

          <Reveal delay={80} className="glass-card inventory-panel">
            <div className="panel-head">
              <div>
                <div className="eyebrow-pill">Saved Skills</div>
                <h3>Current list</h3>
              </div>
              <p>{mySkills.length} items</p>
            </div>

            <div className="inventory-list">
              {mySkills.length === 0 ? (
                <div className="empty-card">
                  <h4>No skills added yet</h4>
                  <p>Start with manual entry or parse your resume.</p>
                </div>
              ) : (
                mySkills.map((item, index) => (
                  <div key={`${item.name}-${index}`} className="inventory-item">
                    <div>
                      <strong>{item.name}</strong>
                      <span>Level {item.level}</span>
                    </div>
                    <button type="button" className="danger-action" onClick={() => handleDeleteSkill(item.name)}>Delete</button>
                  </div>
                ))
              )}
            </div>
          </Reveal>
        </div>

        {mySkills.length > 0 && (
          <Reveal className="center-actions">
            <button className="btn btn-primary btn-large" onClick={() => navigate("/target-role")}>Choose Career Path</button>
          </Reveal>
        )}
      </section>
    </main>
  );
}
