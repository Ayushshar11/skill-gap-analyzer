import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts";
import Reveal from "../components/Reveal";
import API_BASE_URL from "../api";

const DEFAULT_ACTION_ITEMS = [
  {
    name: "Core Technology",
    priority: "High",
    current: 0,
    required: 5,
    gap: 5,
    status: "Needs Improvement",
    learningPlan: "Add your skills and choose a career path to generate a clear roadmap.",
    documentationLinks: [{ title: "MDN Docs", url: "https://developer.mozilla.org/" }],
    link: "https://developer.mozilla.org/",
  },
];

function getPriorityTone(priority) {
  if (priority === "High") return "priority-high";
  if (priority === "Medium") return "priority-medium";
  return "priority-low";
}

export default function Roadmap() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");
  const [analysis, setAnalysis] = useState(null);
  const [targetRole, setTargetRole] = useState(location.state?.targetRole || "");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalysis = async () => {
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const selectedRole = location.state?.targetRole || "";
        const res = await fetch(`${API_BASE_URL}/api/analyze`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ targetRole: selectedRole }),
        });

        if (res.ok) {
          const data = await res.json();
          setTargetRole(data.targetRole || selectedRole || "Full-Stack Developer");
          setAnalysis({
            recommendations: data.roadmap || [],
            chartData: (data.roadmap || []).map((item) => ({
              subject: item.name,
              current: Number(item.current || 0),
              required: Number(item.required || 0),
              fullMark: 5,
            })),
          });
        }
      } catch (err) {
        console.error("Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalysis();
  }, [token, navigate, location.state]);

  const itemsToShow = analysis?.recommendations?.length ? analysis.recommendations : DEFAULT_ACTION_ITEMS;
  const chartData = analysis?.chartData?.length ? analysis.chartData : [{ subject: "Loading...", current: 0, required: 5, fullMark: 5 }];
  const skillsMatched = itemsToShow.filter((item) => Number(item.current || 0) >= Number(item.required || 0)).length;
  const skillsToDevelop = itemsToShow.length - skillsMatched;
  const displayRole = targetRole || "Full-Stack Developer";

  if (loading) {
    return (
      <main className="page-shell">
        <section className="shell loading-shell">
          <div className="glass-card loading-card">
            <div className="eyebrow-pill">Roadmap</div>
            <h2>Analyzing your roadmap...</h2>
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
            <div className="eyebrow-pill">Roadmap</div>
            <h1>{displayRole} roadmap</h1>
            <p>Review current level, required level, gap, priority, and links.</p>
          </div>
          <div className="hero-summary glass-card">
            <span className="tag">Overview</span>
            <h3>{skillsMatched} matched · {skillsToDevelop} pending</h3>
            <p>Generated from your existing analyze endpoint.</p>
          </div>
        </Reveal>

        <div className="roadmap-grid roadmap-grid--clean">
          <Reveal className="glass-card radar-panel">
            <div className="panel-head">
              <div>
                <div className="eyebrow-pill">Skill Radar</div>
                <h3>Current vs required</h3>
              </div>
            </div>
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="78%" data={chartData}>
                  <PolarGrid stroke="rgba(128, 157, 255, 0.18)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: "var(--text-muted)", fontSize: 12 }} />
                  <Radar name="Required" dataKey="required" stroke="#7c72ff" fill="#7c72ff" fillOpacity={0.18} />
                  <Radar name="Current" dataKey="current" stroke="#36d0ff" fill="#36d0ff" fillOpacity={0.26} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="legend-row">
              <div><span className="legend-swatch legend-swatch--required" /> Required</div>
              <div><span className="legend-swatch legend-swatch--current" /> Current</div>
            </div>
          </Reveal>

          <div className="roadmap-items">
            {itemsToShow.map((item, index) => (
              <Reveal key={`${item.name}-${index}`} delay={index * 55} className="glass-card roadmap-card">
                <div className="roadmap-card__top">
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.status}</p>
                  </div>
                  <span className={`priority-badge ${getPriorityTone(item.priority)}`.trim()}>{item.priority || "Low"}</span>
                </div>

                <div className="roadmap-stats">
                  <div>
                    <span>Current</span>
                    <strong>{item.current}</strong>
                  </div>
                  <div>
                    <span>Required</span>
                    <strong>{item.required}</strong>
                  </div>
                  <div>
                    <span>Gap</span>
                    <strong>{item.gap}</strong>
                  </div>
                </div>

                <p className="roadmap-plan">{item.learningPlan}</p>

                <div className="level-bars">
                  {[1, 2, 3, 4, 5].map((step) => (
                    <span
                      key={step}
                      className={`${step <= Number(item.current) ? "is-current" : ""} ${step <= Number(item.required) ? "is-required" : ""}`.trim()}
                    />
                  ))}
                </div>

                {(item.documentationLinks?.length > 0 || item.link) && (
                  <div className="roadmap-links">
                    {(item.documentationLinks || []).map((doc, docIndex) => (
                      <a key={`${doc.title}-${docIndex}`} href={doc.url} target="_blank" rel="noreferrer" className="link-chip">
                        {doc.title}
                      </a>
                    ))}
                    {!item.documentationLinks?.length && item.link && (
                      <a href={item.link} target="_blank" rel="noreferrer" className="link-chip">Documentation</a>
                    )}
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
