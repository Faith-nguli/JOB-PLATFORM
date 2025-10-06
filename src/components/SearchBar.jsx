// src/components/SearchBar.jsx
import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState("");
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");

  function submit(e) {
    e.preventDefault();
    onSearch({ q: q.trim(), location: location.trim(), industry: industry.trim() });
  }

  return (
    <form className="row g-2 mb-4" onSubmit={submit}>
      <div className="col-sm-5">
        <input className="form-control" placeholder="Search title or skills" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="col-sm-3">
        <input className="form-control" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
      </div>
      <div className="col-sm-3">
        <input className="form-control" placeholder="Industry" value={industry} onChange={(e) => setIndustry(e.target.value)} />
      </div>
      <div className="col-sm-1 d-grid">
        <button className="btn btn-primary" type="submit">Go</button>
      </div>
    </form>
  );
}
