// src/components/LoginModal.jsx
import React from "react";
import LoginForm from "./LoginForm";

export default function LoginModal({ isOpen, onClose }) {
  if (!isOpen) return null; // don’t render if closed

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96 relative">
        <button
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
          onClick={onClose}
        >
          ✖
        </button>
        <h2 className="text-lg font-semibold text-pink-700 mb-4">🔐 Login</h2>
        <LoginForm onClose={onClose} />
      </div>
    </div>
  );
}
