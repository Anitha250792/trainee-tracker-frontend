import React from "react";
import { Routes, Route } from "react-router-dom";
import MiniProjectForm from "./components/MiniProjectForm";
import MiniProjectList from "./components/MiniProjectList";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MiniProjectList refreshKey={0} />} />
      <Route path="/trainee" element={<MiniProjectList refreshKey={0} />} />
      <Route path="/trainer" element={<MiniProjectList refreshKey={0} />} />
    </Routes>
  );
}
