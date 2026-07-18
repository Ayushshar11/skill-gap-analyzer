import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
import { api } from "../api";

export default function ResumeUpload({ onSkillsSaved }) {
  const [file, setFile] = useState(null);
  const [parsedSkills, setParsedSkills] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "application/pdf": [".pdf"] },
    multiple: false,
    onDrop: (acceptedFiles) => {
      setFile(acceptedFiles[0]);
      setParsedSkills([]);
      setMessage("");
    },
  });

  const parseResume = async () => {
    if (!file) {
      setMessage("Please select a PDF resume first.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("resume", file);

      const res = await api.post("/api/resume/parse", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setParsedSkills(res.data.skills || []);
      setMessage(res.data.message || "Resume parsed successfully.");
    } catch (err) {
      setMessage(err.response?.data?.message || "Resume parsing failed. Check backend and API key.");
    } finally {
      setLoading(false);
    }
  };

  const saveParsedSkills = async () => {
    if (parsedSkills.length === 0) return;

    setSaving(true);
    try {
      const res = await api.post("/api/auth/add-skills-bulk", { skills: parsedSkills });
      setMessage("Resume skills auto-filled in your assessment form.");
      if (onSkillsSaved) onSkillsSaved(res.data.skills || []);
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not save parsed skills.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="glass-card upload-panel">
      <div className="panel-head">
        <div>
          <div className="eyebrow-pill">AI Resume Parser</div>
          <h3>Upload your resume</h3>
        </div>
        <p>Drag and drop a PDF or click the area below. Existing API calls remain unchanged.</p>
      </div>

      <div {...getRootProps()} className={`upload-dropzone ${isDragActive ? "upload-dropzone--active" : ""}`.trim()}>
        <input {...getInputProps()} />
        <div className="upload-dropzone__icon">⬆</div>
        <h4>{file ? file.name : isDragActive ? "Drop your PDF here" : "Drag & drop your PDF resume here"}</h4>
        <p>Click to browse or drop the file directly.</p>
      </div>

      <div className="panel-actions panel-actions--stack-mobile">
        <button className="btn btn-primary" onClick={parseResume} disabled={loading}>
          {loading ? "Parsing Resume..." : "Parse Resume with AI"}
        </button>
        {parsedSkills.length > 0 && (
          <button className="btn btn-secondary" onClick={saveParsedSkills} disabled={saving}>
            {saving ? "Saving..." : "Auto-fill Assessment"}
          </button>
        )}
      </div>

      {message && <p className="form-message">{message}</p>}

      {parsedSkills.length > 0 && (
        <div className="parsed-skills-grid">
          {parsedSkills.map((skill, index) => (
            <div key={`${skill.name}-${index}`} className="skill-pill">
              <strong>{skill.name}</strong>
              <span>L{skill.level}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
