
import { useEffect, useState } from "react";

const API = "https://fatima-portfolio-6k1o.vercel.app";

function ProjectsManagement() {
  const token = localStorage.getItem("eloraToken");

  const [projects, setProjects] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    image: "",
    project_link: ""
  });

  const loadProjects = async () => {
    try {
      const response = await fetch(`${API}/api/admin/projects`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await response.json();

      if (response.ok) {
        setProjects(data);
      } else {
        setMessage(data.message || "Could not load projects.");
      }
    } catch {
      setMessage("Cannot connect to the backend.");
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      title: "",
      category: "",
      description: "",
      image: "",
      project_link: ""
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const url = editingId
      ? `${API}/api/admin/projects/${editingId}`
      : `${API}/api/admin/projects`;

    try {
      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Operation failed.");
        return;
      }

      setMessage(data.message);
      resetForm();
      loadProjects();
    } catch {
      setMessage("Cannot connect to the backend.");
    }
  };

  const handleEdit = (project) => {
    setEditingId(project.id);
    setFormData({
      title: project.title || "",
      category: project.category || "",
      description: project.description || "",
      image: project.image || "",
      project_link: project.project_link || ""
    });

    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) {
      return;
    }

    try {
      const response = await fetch(`${API}/api/admin/projects/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await response.json();

      setMessage(data.message || "Delete failed.");

      if (response.ok) {
        loadProjects();
      }
    } catch {
      setMessage("Cannot connect to the backend.");
    }
  };

  return (
    <div id="projects">
      <h2>Manage Projects</h2>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <label>Project Title</label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter project title"
          required
        />

        <label>Category</label>
        <input
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder="Enter technology or category"
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter project description"
          required
        />

        <label>Image URL</label>
        <input
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="Enter image URL (optional)"
        />

        <label>Project Link</label>
        <input
          name="project_link"
          value={formData.project_link}
          onChange={handleChange}
          placeholder="Enter project link (optional)"
        />

        <button type="submit">
          {editingId ? "Update Project" : "Add Project"}
        </button>

        {editingId && (
          <button type="button" onClick={resetForm}>
            Cancel Edit
          </button>
        )}
      </form>

      <h2>All Projects</h2>

      {projects.length === 0 && <p>No projects added yet.</p>}

      {projects.map((project) => (
        <div
          key={project.id}
          style={{
            border: "1px solid #d6c7ad",
            padding: "15px",
            marginBottom: "15px"
          }}
        >
          <h3>{project.title}</h3>
          <p>{project.category}</p>
          <p>{project.description}</p>

          <button onClick={() => handleEdit(project)}>Edit</button>
          <button onClick={() => handleDelete(project.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default ProjectsManagement;
