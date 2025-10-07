import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function JobForm() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return alert("Please login first.");

    const newJob = {
      title,
      company,
      location,
      description,
      requirements,
      postedBy: user.id,
      datePosted: new Date().toISOString(),
    };

    fetch("http://localhost:8000/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newJob),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to post job");
        return res.json();
      })
      .then(() => {
        setMessage("Job posted successfully!");
        setTimeout(() => navigate("/my-jobs"), 2000);
      })
      .catch(() => setMessage("Error posting job"));
  };

  return (
    <div className="container mt-5">
      <h2>Post a New Job</h2>
      {message && <div className="alert alert-info">{message}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Job Title</label>
          <input
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Company</label>
          <input
            className="form-control"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Location</label>
          <input
            className="form-control"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>
        </div>
        <div className="mb-3">
          <label className="form-label">Requirements</label>
          <textarea
            className="form-control"
            rows="2"
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            required
          ></textarea>
        </div>
        <button className="btn btn-primary">Post Job</button>
      </form>
    </div>
  );
}
