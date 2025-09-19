import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProjects, updateProject } from "../axios";

function EditProjectForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", description: "" });

  useEffect(() => {
    const loadProject = async () => {
      const data = await fetchProjects();
      const project = data.find((p) => p.id === parseInt(id));
      if (project) {
        setForm({ name: project.name, description: project.description });
      }
    };
    loadProject();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateProject(id, form);
    navigate("/projects"); // redirect to list
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
      <h2 className="text-xl font-bold">Edit Project</h2>

      <input
        type="text"
        name="name"
        placeholder="Project Name"
        value={form.name}
        onChange={handleChange}
        className="w-full border p-2 rounded"
        required
      />

      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        className="w-full border p-2 rounded"
      />

      <button
        type="submit"
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        Update Project
      </button>
    </form>
  );
}

export default EditProjectForm;
