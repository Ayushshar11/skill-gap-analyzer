import React from "react";
import { useNavigate } from "react-router-dom";
import ConstellationBackground from "../components/ConstellationBackground";
import Reveal from "../components/Reveal";
import TypewriterText from "../components/TypewriterText";

const stats = [
  { value: "AI", label: "resume parsing" },
  { value: "11+", label: "target roles" },
  { value: "Top 5", label: "job matches" },
];

const steps = [
  {
    step: "01",
    title: "Upload resume",
    description: "Parse your resume and extract skills into your existing flow.",
  },
  {
    step: "02",
    title: "Assess skills",
    description: "Review your current level and compare it with your target role.",
  },
  {
    step: "03",
    title: "Generate roadmap",
    description: "Get priorities, learning actions, and relevant opportunities.",
  },
];

const features = [
  {
    title: "Resume Parser",
    desc: "Extract skills from PDF resumes.",
    tone: "cyan",
  },
  {
    title: "Skill Analysis",
    desc: "Measure gaps against your chosen role.",
    tone: "violet",
  },
  {
    title: "Roadmap",
    desc: "See priorities, actions, and documentation links.",
    tone: "blue",
  },
  {
    title: "Job Board",
    desc: "Explore role-based job opportunities.",
    tone: "teal",
  },
];

export default function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  return (
    <div className="home-page home-page--formal">
      <section className="hero-section hero-section--formal">
        <ConstellationBackground />
        <div className="hero-section__aurora" />
        <div className="shell hero-grid hero-grid--formal">
          <Reveal className="hero-copy hero-copy--formal">
            <div className="eyebrow-pill">AI career platform</div>
            <h1>
              <span className="headline-soft">Smarter career growth with</span>
              <span className="headline-main">
                <TypewriterText text="Skill Gap Analyzer" />
              </span>
            </h1>
            <p className="hero-copy__lead">
              Upload your resume, analyze your skills, identify gaps, generate a roadmap, and explore relevant jobs in one platform.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary btn-large" onClick={() => navigate(token ? "/dashboard" : "/signup")}>Get Started</button>
              <button className="btn btn-secondary btn-large" onClick={() => navigate(token ? "/skills" : "/login")}>Analyze Resume</button>
            </div>
            <div className="hero-stats-strip hero-stats-strip--formal">
              {stats.map((item) => (
                <div key={item.label} className="hero-stat-mini">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="hero-visual hero-visual--formal" delay={120}>
            <div className="showcase-panel showcase-panel--primary showcase-panel--formal">
              <div className="showcase-panel__header">
                <span className="status-dot" />
                <span>Career snapshot</span>
              </div>
              <div className="showcase-stack showcase-stack--formal">
                <div className="showcase-card glass-card">
                  <p>Target Role</p>
                  <h3>Full-Stack Developer</h3>
                  <span>Role alignment active</span>
                </div>
                <div className="showcase-metrics showcase-metrics--grid">
                  <div className="metric-pill">
                    <strong>12</strong>
                    <span>skills tracked</span>
                  </div>
                  <div className="metric-pill">
                    <strong>3</strong>
                    <span>high-priority gaps</span>
                  </div>
                </div>
                <div className="glass-card showcase-roadmap showcase-roadmap--formal">
                  <div className="roadmap-line">
                    <span />
                    <div>
                      <strong>React</strong>
                      <small>L2 → L4 required</small>
                    </div>
                    <b>High</b>
                  </div>
                  <div className="roadmap-line">
                    <span />
                    <div>
                      <strong>Node.js</strong>
                      <small>L3 → L4 required</small>
                    </div>
                    <b>Medium</b>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-block section-block--tight">
        <div className="shell">
          <Reveal className="stats-grid stats-grid--formal">
            {stats.map((item) => (
              <div key={item.label} className="glass-card stat-card">
                <strong>{item.value}</strong>
                <p>{item.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="how-it-works" className="section-block section-block--formal">
        <div className="shell shell--narrow">
          <Reveal className="section-heading section-heading--formal">
            <div className="eyebrow-pill">How it works</div>
            <h2>A simple and clear workflow</h2>
            <p>Everything stays connected to your current backend and existing features.</p>
          </Reveal>
          <div className="steps-grid steps-grid--formal">
            {steps.map((item, index) => (
              <Reveal key={item.step} delay={index * 90} className="glass-card step-card step-card--formal">
                <span className="step-card__number">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="section-block section-block--formal">
        <div className="shell shell--narrow">
          <Reveal className="section-heading section-heading--formal">
            <div className="eyebrow-pill">Key features</div>
            <h2>Everything you need in one workspace</h2>
          </Reveal>
          <div className="features-grid features-grid--formal">
            {features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 70} className={`glass-card feature-card feature-card--formal feature-card--${feature.tone}`.trim()}>
                <div className="feature-card__tag">0{index + 1}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-block--formal">
        <div className="shell shell--narrow">
          <Reveal className="cta-banner cta-banner--formal glass-card">
            <div>
              <div className="eyebrow-pill">Get started</div>
              <h2>Build a clearer path to your target role.</h2>
              <p>Use the same working product with a cleaner and more formal interface.</p>
            </div>
            <div className="cta-banner__actions">
              <button className="btn btn-primary" onClick={() => navigate(token ? "/dashboard" : "/signup")}>Open Platform</button>
              <button className="btn btn-secondary" onClick={() => navigate(token ? "/roadmap" : "/login")}>View Roadmap</button>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="site-footer site-footer--formal">
        <div className="shell site-footer__inner">
          <div>
            <div className="brand-mark brand-mark--footer">
              <span className="brand-mark__icon">✦</span>
              <span>
                <strong>Skill Gap</strong>
                <small>Analyzer</small>
              </span>
            </div>
            <p>Formal AI-powered skill analysis, roadmap planning, and job discovery.</p>
          </div>
          <div className="site-footer__meta">
            <span>Skills</span>
            <span>Roadmap</span>
            <span>Jobs</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
