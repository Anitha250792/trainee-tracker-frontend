// src/components/LoginForm.jsx
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function LoginForm({ onClose }) {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 400); // remove after animation
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Validation
    if (!username.trim() || !password.trim()) {
      setError("Both username and password are required.");
      triggerShake();
      return;
    }
    if (password.length < 4) {
      setError("Password must be at least 4 characters.");
      triggerShake();
      return;
    }

    setError("");
    setLoading(true);

    try {
      await login(username, password);
      toast.success(`Welcome back, ${username}! 🎉`);
      onClose(); // ✅ close popup after success
    } catch (err) {
      setError("Invalid username or password.");
      toast.error("Login failed. Please try again.");
      triggerShake();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div
        className={`bg-white p-6 rounded-lg shadow-lg w-96 ${
          shake ? "animate-shake" : ""
        }`}
      >
        <h2 className="text-xl font-bold mb-4 text-pink-700 text-center">
          🔐 Login
        </h2>

        {error && (
          <p className="text-red-600 text-sm mb-3 text-center">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 
                       text-black placeholder-gray-500
                       focus:outline-none focus:ring-2 focus:ring-pink-400"
            disabled={loading}
          />
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 
                       text-black placeholder-gray-500
                       focus:outline-none focus:ring-2 focus:ring-pink-400"
            disabled={loading}
          />
          <div className="flex justify-between items-center">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-pink-500 text-white font-medium rounded hover:bg-pink-600 transition flex items-center justify-center disabled:opacity-50"
            >
              {loading ? (
                <svg
                  className="animate-spin h-5 w-5 mr-2 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  ></path>
                </svg>
              ) : null}
              {loading ? "Logging in..." : "Login"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
