// src/components/NavBar.jsx
import LoginForm from "./LoginForm";
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function NavBar() {
  const { token, logout } = useAuth();
  const [showLogin, setShowLogin] = useState(false);

  return (
    <nav className="bg-pink-600 text-white px-6 py-3 flex justify-between items-center">
      <h1 className="font-bold text-lg">Trainee Tracker</h1>

      <div>
        {!token ? (
          <button
            onClick={() => setShowLogin(true)}
            className="bg-white text-pink-600 px-4 py-2 rounded-lg hover:bg-pink-100 transition"
          >
            Login
          </button>
        ) : (
          <button
            onClick={logout}
            className="bg-white text-pink-600 px-4 py-2 rounded-lg hover:bg-pink-100 transition"
          >
            Logout
          </button>
        )}
      </div>

      {/* Show Login Popup */}
      {showLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <button
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
              onClick={() => setShowLogin(false)}
            >
              ✖
            </button>
            <h2 className="text-lg font-semibold text-pink-700 mb-4">🔐 Login</h2>
            <LoginForm onClose={() => setShowLogin(false)} />
          </div>
        </div>
      )}
    </nav>
  );
}
