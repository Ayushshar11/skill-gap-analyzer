import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function JobBoard({ targetRole }) {
  const [location, setLocation] = useState("India");
  const [jobs, setJobs] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchJobs = async () => {
    const role = targetRole || "Full-Stack Developer";
    setLoading(true);
    setMessage("");

    try {
      const res = await api.post("/api/jobs", { targetRole: role, location });
      setJobs(res.data.jobs || []);
      setMessage(res.data.message || `Top openings for ${role}`);
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not fetch jobs.");
      setJobs(err.response?.data?.jobs || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [targetRole]);

  return (
    <section className="glass-card jobs-panel">
      <div className="panel-head panel-head--responsive">
        <div>
          <div className="eyebrow-pill">Job Board</div>
          <h3>Relevant opportunities</h3>
          <p>Fetched from your current backend integration.</p>
        </div>

        <div className="jobs-filter-bar">
          <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location" />
          <button className="btn btn-primary" onClick={fetchJobs} disabled={loading}>
            {loading ? "Loading..." : "Find Jobs"}
          </button>
        </div>
      </div>

      {message && <p className="muted-copy">{message}</p>}

      <div className="job-grid">
        {jobs.length === 0 ? (
          <div className="empty-card">
            <h4>No jobs loaded yet</h4>
            <p>Search again after updating the role or location.</p>
          </div>
        ) : (
          jobs.slice(0, 5).map((job, index) => (
            <article key={index} className="job-card glass-card glass-card--soft">
              <div className="job-card__meta">
                <span className="tag">{job.source || "Job"}</span>
                <span>{job.location || "Location not specified"}</span>
              </div>
              <h4>{job.title}</h4>
              <p className="job-card__company">{job.company || "Company not specified"}</p>
              <div className="job-card__footer">
                <span>Apply through source</span>
                <a href={job.applyLink} target="_blank" rel="noreferrer" className="btn btn-secondary btn-small">
                  Apply
                </a>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
