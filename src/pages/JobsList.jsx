// src/pages/JobsList.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import { API_BASE } from "../config";

export default function JobsList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [clientQ, setClientQ] = useState("");

  useEffect(() => {
    fetchJobs({});
    // eslint-disable-next-line
  }, []);

  async function fetchJobs(filters) {
    setLoading(true);
    // json-server supports simple query params like ?location=...&industry=...
    const params = new URLSearchParams();
    if (filters.location) params.set("location", filters.location);
    if (filters.industry) params.set("industry", filters.industry);
    // fetch all (with server filters) and apply client q locally
    const url = `${API_BASE}/jobs${params.toString() ? `?${params.toString()}` : ""}`;
    const res = await fetch(url);
    const data = await res.json();
    // apply client-side query (search title and skills)
    if (filters.q) {
      const qLower = filters.q.toLowerCase();
      const filtered = data.filter(j =>
        (j.title && j.title.toLowerCase().includes(qLower)) ||
        (j.skills && j.skills.join(" ").toLowerCase().includes(qLower))
      );
      setJobs(filtered);
      setClientQ(filters.q);
    } else {
      setJobs(data);
      setClientQ("");
    }
    setLoading(false);
  }

  return (
    <div className="container">
      <h2 className="mb-3 text-primary">Available Jobs</h2>

      <SearchBar onSearch={(filters) => fetchJobs(filters)} />

      {loading ? <p>Loading jobs...</p> : (
        <>
          {jobs.length === 0 ? (
            <div className="alert alert-warning">No jobs found.</div>
          ) : (
            <div className="row g-4">
              {jobs.map(job => (
                <div className="col-md-4" key={job.id}>
                  <div className="card h-100 shadow-sm">
                    <div className="card-body d-flex flex-column">
                      <div>
                        <h5 className="card-title">{job.title}</h5>
                        <h6 className="card-subtitle mb-2 text-muted">{job.company}</h6>
                        <p className="mb-1"><strong>Location:</strong> {job.location}</p>
                        <p className="mb-1"><strong>Industry:</strong> {job.industry}</p>
                        <p className="mb-2"><strong>Skills:</strong> {job.skills?.join(", ")}</p>
                        <p className="text-truncate">{job.description}</p>
                      </div>
                      <div className="mt-auto">
                        <Link to={`/jobs/${job.id}`} className="btn btn-primary w-100">View & Apply</Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
