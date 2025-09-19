import { useEffect, useState } from "react";
import { fetchProjects, deleteProject, updateProject } from "../api/axios";

function MiniProjectList({ refreshKey }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    const loadProjects = async () => {
      setLoading(true);
      try {
        const data = await fetchProjects({}, controller.signal);
        setProjects(data);
        setError(null);
      } catch (err) {
        console.error("❌ Error fetching projects:", err);
        setError("Failed to load projects.");
      } finally {
        setLoading(false);
      }
    };
    loadProjects();
    return () => controller.abort();
  }, [refreshKey]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      await deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete project.");
    }
  };

  const handleEdit = (project) => {
    setEditingId(project.id);
    setEditData({ ...project });
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData({});
  };

  const handleSave = async () => {
    try {
      const updated = await updateProject(editingId, editData);
      setProjects((prev) =>
        prev.map((p) => (p.id === editingId ? updated : p))
      );
      handleCancel();
    } catch (err) {
      console.error(err);
      alert("Failed to update project.");
    }
  };

  if (loading) return <p className="text-pink-600">Loading projects...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div className="space-y-4">
      {projects.map((project) => (
        <div
          key={project.id}
          className="p-4 border border-pink-200 rounded-lg bg-white shadow-sm"
        >
          {editingId === project.id ? (
            <div className="space-y-2">
              <input
                type="text"
                value={editData.title}
                onChange={(e) =>
                  setEditData({ ...editData, title: e.target.value })
                }
                className="w-full border rounded px-2 py-1"
              />
              <textarea
                value={editData.description || ""}
                onChange={(e) =>
                  setEditData({ ...editData, description: e.target.value })
                }
                className="w-full border rounded px-2 py-1"
              />
              <input
                type="text"
                value={editData.assigned_to || ""}
                onChange={(e) =>
                  setEditData({ ...editData, assigned_to: e.target.value })
                }
                placeholder="Assigned To"
                className="w-full border rounded px-2 py-1"
              />
              <select
                value={editData.priority}
                onChange={(e) =>
                  setEditData({ ...editData, priority: e.target.value })
                }
                className="w-full border rounded px-2 py-1"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              <select
                value={editData.status}
                onChange={(e) =>
                  setEditData({ ...editData, status: e.target.value })
                }
                className="w-full border rounded px-2 py-1"
              >
                <option value="todo">To Do</option>
                <option value="inprogress">In Progress</option>
                <option value="complete">Complete</option>
              </select>
              <input
                type="date"
                value={editData.due_date || ""}
                onChange={(e) =>
                  setEditData({ ...editData, due_date: e.target.value })
                }
                className="w-full border rounded px-2 py-1"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md shadow"
                >
                  Save
                </button>
                <button
                  onClick={handleCancel}
                  className="bg-gray-400 hover:bg-gray-500 text-white px-3 py-1 rounded-md shadow"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-pink-800">{project.title}</h3>
                <p className="text-sm text-slate-700">
                  {project.description || "No description"}
                </p>
                <div className="mt-2 text-sm text-slate-600 space-y-1">
                  <p>
                    <span className="font-medium">Priority:</span> {project.priority}
                  </p>
                  <p>
                    <span className="font-medium">Status:</span> {project.status}
                  </p>
                  <p>
                    <span className="font-medium">Assigned To:</span>{" "}
                    {project.assigned_to || "Unassigned"}
                  </p>
                  <p>
                    <span className="font-medium">Due Date:</span>{" "}
                    {project.due_date || "Not set"}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(project)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md shadow"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(project.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md shadow"
                >
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default MiniProjectList;
