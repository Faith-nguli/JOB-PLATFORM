import React, { createContext, useEffect, useState } from "react";
import { API_BASE } from "../config";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  // persist user in localStorage
  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  // 🔹 LOGIN
  const login = async (email, password) => {
    const res = await fetch(
      `${API_BASE}/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
    );
    const data = await res.json();

    if (!data || data.length === 0) {
      throw new Error("Invalid credentials");
    }

    setUser(data[0]);
    return data[0];
  };

  // 🔹 LOGOUT
  const logout = () => {
    setUser(null);
  };

  // 🔹 REGISTER
  const register = async (payload) => {
    const check = await fetch(
      `${API_BASE}/users?email=${encodeURIComponent(payload.email)}`
    ).then((r) => r.json());

    if (check.length > 0) throw new Error("Email already registered");

    const res = await fetch(`${API_BASE}/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error("Registration failed");

    const newUser = await res.json();
    setUser(newUser);
    return newUser;
  };

  // 🔹 UPDATE PROFILE
  const updateProfile = async (id, data) => {
    const res = await fetch(`http://localhost:8000/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      throw new Error(`Failed to update profile: ${res.status}`);
    }

    const updatedUser = await res.json();

    // merge old + new user data
    setUser((prev) => ({ ...prev, ...updatedUser }));

    return updatedUser;
  };

  // 🔹 ROLE CHECK
  const isEmployer = () => user?.role === "employer";

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        register,
        updateProfile,
        isEmployer,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
