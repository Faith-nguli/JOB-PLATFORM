// src/pages/Profile.jsx
import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Profile() {
  const { user, setUser, updateProfile } = useContext(AuthContext);
  const [bio, setBio] = useState(user?.profile?.bio || "");
  const [skills, setSkills] = useState((user?.profile?.skills || []).join(", "));
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  if (!user)
    return (
      <div className="container py-5 text-center">
        <p className="text-muted">Please login to view your profile.</p>
      </div>
    );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const updatedProfile = {
      profile: {
        bio,
        skills: skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      },
    };

    try {
      // ✅ Save changes to JSON server
      const res = await fetch(`http://localhost:8000/users/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProfile),
      });

      if (!res.ok) throw new Error("Failed to update");

      const updatedUser = await res.json();

      // ✅ Update local state so UI refreshes instantly
      setUser(updatedUser);

      setMessage("✅ Profile updated successfully!");
    } catch (err) {
      setMessage("❌ Failed to update profile.");
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(""), 4000);
    }
  };

  return (
    <div className="container py-4">
      <div className="row g-4">
        {/* Left side - Profile info */}
        <div className="col-12 col-md-4">
          <div className="card shadow-sm p-3 h-100 text-center">
            <img
              src={
                user.profile?.avatar ||
                "https://cdn-icons-png.flaticon.com/512/149/149071.png"
              }
              alt="avatar"
              className="rounded-circle mb-3"
              width="120"
              height="120"
            />
            <h5 className="mb-1">{user.name}</h5>
            <p className="text-muted mb-1">{user.email}</p>
            <p className="text-primary fw-semibold mb-2">
              {user.role || "User"}
            </p>

            {/* ✅ Show live updated Bio and Skills */}
            {user.profile?.bio && (
              <p className="mt-3 text-secondary">
                <strong>Bio:</strong> {user.profile.bio}
              </p>
            )}
            {user.profile?.skills?.length > 0 && (
              <div className="mt-2">
                <strong>Skills:</strong>
                <div className="d-flex flex-wrap justify-content-center mt-1">
                  {user.profile.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="badge bg-info text-dark m-1 px-3 py-2"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right side - Edit form */}
        <div className="col-12 col-md-8">
          <div className="card shadow-sm p-4">
            <h4 className="mb-3">Edit Profile</h4>
            {message && (
              <div
                className={`alert ${
                  message.startsWith("✅") ? "alert-success" : "alert-danger"
                }`}
              >
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Bio</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell something about yourself..."
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Skills (comma separated)
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="e.g. React, Flask, Python"
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
