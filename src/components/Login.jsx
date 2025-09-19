import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("user");

  const handleLogin = (e) => {
    e.preventDefault();
    // For now, we just save dummy token & role
    login("dummy-token", role);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-sm mx-auto mt-12">
      <h2 className="text-lg font-semibold text-pink-700 mb-4">🔐 Login</h2>

      <form onSubmit={handleLogin} className="space-y-4">
        {/* Username field */}
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full border border-pink-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        />

        {/* Role dropdown */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full border border-pink-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        {/* Submit button */}
        <button
          type="submit"
          className="w-full bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}
