// src/pages/PostJob.jsx
import React, { useEffect, useState, useContext } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { API_BASE } from "../config";

export default function PostJob() {
  const { user } = useContext(AuthContext);
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");
  const [skills, setSkills] = useState("");
  const [description, setDescription] = useState("");
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("edit");
  const navigate = useNavigate();

  useEffect(() => {
    if (editId) {
      fetch(`${API_BASE}/jobs/${editId}`).then(r => r.json()).then(j => {
        setTitle(j.title || "");
        setCompany(j.company || "");
        setLocation(j.location || "");
        setIndustry(j.industry || "");
        setSkills((j.skills || []).join(", "));
        setDescription(j.description || "");
      });
    } else if (user) {
      setCompany(user.name || "");
    }
  }, [editId, user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert("Please log in as an employer to post a job.");
    const payload = {
      title, company, location, industry,
      skills: skills.split(",").map(s => s.trim()).filter(Boolean),
      description,
      postedBy: user.id
    };

    if (editId) {
      // PATCH
      const res = await fetch(`${API_BASE}/jobs/${editId}`, {
        method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
      });
      if (res.ok) {
        alert("Job updated");
        navigate(`/jobs/${editId}`);
      } else alert("Failed to update job");
    } else {
      const res = await fetch(`${API_BASE}/jobs`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
      });
      if (res.ok) {
        alert("Job posted");
        navigate("/");
      } else alert("Failed to post job");
    }
  };

  return (
    <div className="container">
      <h2 className="mb-3">{editId ? "Edit Job" : "Post a Job"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Company</label>
          <input className="form-control" value={company} onChange={(e) => setCompany(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Location</label>
          <input className="form-control" value={location} onChange={(e) => setLocation(e.target.value)} />
        </div>
        <div className="mb-3">
          <label className="form-label">Industry</label>
          <input className="form-control" value={industry} onChange={(e) => setIndustry(e.target.value)} />
        </div>
        <div className="mb-3">
          <label className="form-label">Skills (comma separated)</label>
          <input className="form-control" value={skills} onChange={(e) => setSkills(e.target.value)} />
        </div>
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea className="form-control" value={description} onChange={(e) => setDescription(e.target.value)} rows={5} />
        </div>
        <button className="btn btn-success">{editId ? "Save changes" : "Post job"}</button>
      </form>
    </div>
  );
}
