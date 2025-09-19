// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { Toaster } from "react-hot-toast";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* ✅ Toast container added */}
    <Toaster
      position="top-right"
      toastOptions={{
        success: {
          style: { background: "#4ade80", color: "#fff" }, // green
        },
        error: {
          style: { background: "#f87171", color: "#fff" }, // red
        },
      }}
    />
    <App />
  </React.StrictMode>
);
