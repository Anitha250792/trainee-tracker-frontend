// src/components/MiniProjectForm.jsx
import React, { useState } from "react";
import { createProject } from "../api/axios";

function MiniProjectForm({ onSaved }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    assigned_to: "",
    priority: "medium",
    status: "todo",
    due_date: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await createProject(formData);
      setFormData({
        title: "",
        description: "",
        assigned_to: "",
        priority: "medium",
        status: "todo",
        due_date: "",
      });
      if (onSaved) onSaved(); // refresh project list
    } catch (err) {
      console.error("❌ Error creating project:", err.response?.data || err);
      setError("Failed to create project. Check backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {error && <p className="text-red-600">{error}</p>}

      <input
        type="text"
        name="title"
        placeholder="Project Title"
        value={formData.title}
        onChange={handleChange}
        required
        className="w-full border rounded px-2 py-1"
      />

      <textarea
        name="description"
        placeholder="Project Description"
        value={formData.description}
        onChange={handleChange}
        className="w-full border rounded px-2 py-1"
      />

      <input
        type="text"
        name="assigned_to"
        placeholder="Assigned To"
        value={formData.assigned_to}
        onChange={handleChange}
        className="w-full border rounded px-2 py-1"
      />

      <div className="flex gap-2">
        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          className="border rounded px-2 py-1 flex-1"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border rounded px-2 py-1 flex-1"
        >
          <option value="todo">To Do</option>
          <option value="inprogress">In Progress</option>
          <option value="complete">Complete</option>
        </select>

        <input
          type="date"
          name="due_date"
          value={formData.due_date}
          onChange={handleChange}
          className="border rounded px-2 py-1 flex-1"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-1 rounded shadow"
      >
        {loading ? "Saving..." : "Create Project"}
      </button>
    </form>
  );
}

export default MiniProjectForm;
