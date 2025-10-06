// src/pages/JobDetails.jsx
import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { API_BASE } from "../config";

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isEmployer } = useContext(AuthContext);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [resumeFilename, setResumeFilename] = useState("");
  const [coverLetter, setCoverLetter] = useState("");

  useEffect(() => {
    fetch(`${API_BASE}/jobs/${id}`).then(r => r.json()).then(data => {
      setJob(data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!user) return alert("Please login to apply");

    const payload = {
      jobId: Number(id),
      userId: user.id,
      resume: resumeFilename || "resume.pdf",
      coverLetter
    };
    const res = await fetch(`${API_BASE}/applications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      alert("Application submitted");
      setResumeFilename(""); setCoverLetter("");
      navigate("/my-applications");
    } else {
      alert("Failed to submit application");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this job?")) return;
    const res = await fetch(`${API_BASE}/jobs/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert("Job deleted");
      navigate("/");
    } else {
      alert("Failed to delete");
    }
  };

  const handleEdit = () => {
    // Simple edit by navigating to post-job with ?edit=id (or implement JobEdit page)
    navigate(`/post-job?edit=${id}`);
  };

  if (loading) return <p>Loading...</p>;
  if (!job) return <p>Job not found.</p>;

  const isOwner = user && (user.id === job.postedBy);

  return (
    <div className="container">
      <div className="card shadow-sm p-4">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <h2 className="text-primary">{job.title}</h2>
            <h6 className="text-muted">{job.company} • {job.location}</h6>
          </div>
          {isOwner && (
            <div>
              <button className="btn btn-outline-secondary me-2" onClick={handleEdit}>Edit</button>
              <button className="btn btn-outline-danger" onClick={handleDelete}>Delete</button>
            </div>
          )}
        </div>

        <p className="mt-3"><strong>Industry:</strong> {job.industry}</p>
        <p><strong>Skills:</strong> {job.skills?.join(", ")}</p>
        <p>{job.description}</p>

        <hr />
        <h5>Apply</h5>
        <form onSubmit={handleApply}>
          <div className="mb-3">
            <label className="form-label">Resume filename (simulate upload)</label>
            <input className="form-control" value={resumeFilename} onChange={(e) => setResumeFilename(e.target.value)} placeholder="e.g. my-cv.pdf" />
            <div className="form-text">json-server cannot store files; using filename to simulate.</div>
          </div>
          <div className="mb-3">
            <label className="form-label">Cover letter</label>
            <textarea className="form-control" value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} rows={4} />
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-success" type="submit">Submit Application</button>
            <button className="btn btn-outline-secondary" type="button" onClick={() => { setResumeFilename(""); setCoverLetter(""); }}>Clear</button>
          </div>
        </form>
      </div>
    </div>
  );
}
