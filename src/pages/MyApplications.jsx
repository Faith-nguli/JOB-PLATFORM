// src/pages/MyApplications.jsx
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { API_BASE } from "../config";

export default function MyApplications() {
  const { user } = useContext(AuthContext);
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    fetch(`${API_BASE}/applications?userId=${user.id}`)
      .then(r => r.json())
      .then(data => {
        setApps(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [user]);

  if (!user) return <div className="container"><p>Please log in to see your applications.</p></div>;
  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <h2 className="mb-3">My Applications</h2>
      {apps.length === 0 ? (
        <div className="alert alert-info">You have not applied to any jobs yet.</div>
      ) : (
        <div className="list-group">
          {apps.map(a => (
            <ApplicationItem key={a.id} app={a} />
          ))}
        </div>
      )}
    </div>
  );
}

function ApplicationItem({ app }) {
  const [jobTitle, setJobTitle] = useState("");
  useEffect(() => {
    fetch(`${API_BASE}/jobs/${app.jobId}`).then(r => r.json()).then(j => setJobTitle(j?.title || "Job"));
  }, [app.jobId]);

  return (
    <div className="list-group-item d-flex justify-content-between align-items-start">
      <div>
        <h5>{jobTitle}</h5>
        <p className="mb-1"><small>Cover: {app.coverLetter?.slice(0, 120)}</small></p>
        <p className="mb-0"><small>Resume: {app.resume}</small></p>
      </div>
      <div>
        <Link to={`/jobs/${app.jobId}`} className="btn btn-outline-primary btn-sm">View Job</Link>
      </div>
    </div>
  );
}
