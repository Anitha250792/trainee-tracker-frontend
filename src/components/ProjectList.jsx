import { useEffect, useState } from "react";
import { fetchProjects, deleteProject, updateProject } from "../api/axios";

function ProjectList({ refreshKey }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    const controller = new AbortController();

    async function loadProjects() {
      try {
        setLoading(true);
        console.log("Fetching projects...");
        const data = await fetchProjects(controller.signal);
        console.log("Fetched projects:", data);
        setProjects(data);
        setError("");
      } catch (err) {
        console.error("Error fetching projects:", err);
        setError("Failed to fetch projects");
      } finally {
        setLoading(false);
      }
    }

    loadProjects();
    return () => controller.abort();
  }, [refreshKey]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      await deleteProject(id);
      setProjects(projects.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete project");
    }
  };

  const handleEdit = (project) => {
    setEditId(project.id);
    setEditData({ ...project });
  };

  const handleCancel = () => {
    setEditId(null);
    setEditData({});
  };

  const handleSave = async (id) => {
    try {
      const updated = await updateProject(id, editData);
      setProjects(projects.map((p) => (p.id === id ? updated : p)));
      setEditId(null);
      setEditData({});
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update project");
    }
  };

  if (loading) return <p className="text-gray-600">Loading projects...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  if (!projects || projects.length === 0) {
    return <p className="text-gray-500">No projects found.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-lg shadow-md">
        <thead>
          <tr className="bg-pink-200 text-left text-sm font-semibold">
            <th className="px-4 py-2">Title</th>
            <th className="px-4 py-2">Description</th>
            <th className="px-4 py-2">Assigned To</th>
            <th className="px-4 py-2">Priority</th>
            <th className="px-4 py-2">Due Date</th>
            <th className="px-4 py-2">Status</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((proj) => (
            <tr key={proj.id} className="border-b hover:bg-pink-50 text-sm">
              <td className="px-4 py-2 font-medium">
                {editId === proj.id ? (
                  <input
                    type="text"
                    value={editData.title}
                    onChange={(e) =>
                      setEditData({ ...editData, title: e.target.value })
                    }
                    className="border rounded px-2 py-1 w-full"
                  />
                ) : (
                  proj.title
                )}
              </td>
              <td className="px-4 py-2">
                {editId === proj.id ? (
                  <textarea
                    value={editData.description}
                    onChange={(e) =>
                      setEditData({ ...editData, description: e.target.value })
                    }
                    className="border rounded px-2 py-1 w-full"
                  />
                ) : (
                  proj.description
                )}
              </td>
              <td className="px-4 py-2">{proj.assigned_to || "—"}</td>
              <td className="px-4 py-2 capitalize">{proj.priority}</td>
              <td className="px-4 py-2">
                {proj.due_date
                  ? new Date(proj.due_date).toLocaleDateString()
                  : "—"}
              </td>
              <td className="px-4 py-2 capitalize">{proj.status}</td>
              <td className="px-4 py-2 space-x-2">
                {editId === proj.id ? (
                  <>
                    <button
                      onClick={() => handleSave(proj.id)}
                      className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 text-xs"
                    >
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500 text-xs"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => handleEdit(proj)}
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-xs"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(proj.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-xs"
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProjectList;
