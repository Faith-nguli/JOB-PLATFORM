import React, { useEffect, useState } from "react";

export default function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (user) {
      fetch(`http://localhost:8000/jobs?postedBy=${user.id}`)
        .then((res) => res.json())
        .then(setJobs);
    }
  }, [user]);

  const deleteJob = (id) => {
    if (window.confirm("Delete this job?")) {
      fetch(`http://localhost:8000/jobs/${id}`, { method: "DELETE" })
        .then(() => setJobs(jobs.filter((j) => j.id !== id)));
    }
  };

  return (
    <div className="container mt-5">
      <h2>My Posted Jobs</h2>
      {jobs.length === 0 ? (
        <p>You haven’t posted any jobs yet.</p>
      ) : (
        jobs.map((job) => (
          <div key={job.id} className="card mb-3 p-3">
            <h5>{job.title}</h5>
            <p><strong>Company:</strong> {job.company}</p>
            <p>{job.description}</p>
            <button className="btn btn-danger btn-sm" onClick={() => deleteJob(job.id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}
