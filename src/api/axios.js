import axios from "axios";

// Always force HTTP (not HTTPS) for local dev
const BASE_URL = "http://127.0.0.1:8000/api/";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  withCredentials: false,
});

// --- Project APIs ---

export const fetchProjects = async (params = {}, signal) => {
  const res = await api.get("projects/", { params, signal });
  return res.data;
};

export const createProject = async (project) => {
  const payload = {
    title: project.title,
    description: project.description || "",
    assigned_to: project.assigned_to || "",
    priority: project.priority || "medium",
    due_date: project.due_date || null,
    status: project.status || "todo",
  };
  const res = await api.post("projects/", payload);
  return res.data;
};

export const updateProject = async (id, patch) => {
  const res = await api.put(`projects/${id}/`, patch);
  return res.data;
};

export const deleteProject = async (id) => {
  const res = await api.delete(`projects/${id}/`);
  return res.data;
};

export default api;
