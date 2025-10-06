// src/pages/Profile.jsx
import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";



export default function Profile() {
  const { user, updateProfile } = useContext(AuthContext);
  const [bio, setBio] = useState(user?.profile?.bio || "");
  const [skills, setSkills] = useState((user?.profile?.skills || []).join(", "));
  const [message, setMessage] = useState("");

  if (!user) return <div className="container"><p>Please login to view profile.</p></div>;

  const submit = async (e) => {
    e.preventDefault();
    const patch = { profile: { bio, skills: skills.split(",").map(s => s.trim()).filter(Boolean) } };
    try {
      await updateProfile(user.id, patch);
      setMessage("Profile updated");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setMessage("Update failed");
    }
  };

  return (
    <div className="container">
      <h2 className="mb-3">My Profile</h2>
      {message && <div className="alert alert-info">{message}</div>}
      <div className="card p-3 mb-4">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
      </div>

      <div className="card p-3">
        <h5>Edit Profile</h5>
        <form onSubmit={submit}>
          <div className="mb-3">
            <label className="form-label">Bio</label>
            <textarea className="form-control" value={bio} onChange={(e) => setBio(e.target.value)} />
          </div>
          <div className="mb-3">
            <label className="form-label">Skills (comma separated)</label>
            <input className="form-control" value={skills} onChange={(e) => setSkills(e.target.value)} />
          </div>
          <button className="btn btn-primary">Save</button>
        </form>
      </div>
    </div>
  );
}
