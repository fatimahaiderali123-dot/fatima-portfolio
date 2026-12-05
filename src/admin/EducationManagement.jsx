
import { useEffect, useState } from "react";
import "./EducationManagement.css";

const API = "https://fatima-portfolio-6k1o.vercel.app";

function EducationManagement() {
  const token = localStorage.getItem("eloraToken");

  const [education, setEducation] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    degree: "",
    institution: "",
    duration: "",
    description: ""
  });

  const loadEducation = async () => {
    try {
      const response = await fetch(`${API}/api/admin/education`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await response.json();

      if (response.ok) {
        setEducation(data);
      } else {
        setMessage(data.message || "Could not load education.");
      }
    } catch {
      setMessage("Cannot connect to the backend.");
    }
  };

  useEffect(() => {
    loadEducation();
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
      degree: "",
      institution: "",
      duration: "",
      description: ""
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const url = editingId
      ? `${API}/api/admin/education/${editingId}`
      : `${API}/api/admin/education`;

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
      loadEducation();
    } catch {
      setMessage("Cannot connect to the backend.");
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({
      degree: item.degree || "",
      institution: item.institution || "",
      duration: item.duration || "",
      description: item.description || ""
    });

    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this education record?")) {
      return;
    }

    try {
      const response = await fetch(
        `${API}/api/admin/education/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Delete failed.");
        return;
      }

      setMessage(data.message);
      loadEducation();
    } catch {
      setMessage("Cannot connect to the backend.");
    }
  };

  return (
    <div id="education">
      <h2>Manage Education</h2>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <label>Degree</label>
        <input
          name="degree"
          value={formData.degree}
          onChange={handleChange}
          placeholder="Example: BS Computer Science"
          required
        />

        <label>Institution</label>
        <input
          name="institution"
          value={formData.institution}
          onChange={handleChange}
          placeholder="Enter institution name"
          required
        />

        <label>Duration</label>
        <input
          name="duration"
          value={formData.duration}
          onChange={handleChange}
          placeholder="Example: 2023 - 2027"
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter education details"
          required
        />

        <button type="submit">
          {editingId ? "Update Education" : "Add Education"}
        </button>

        {editingId && (
          <button type="button" onClick={resetForm}>
            Cancel Edit
          </button>
        )}
      </form>

      <h2>All Education Records</h2>

      {education.length === 0 && <p>No education records added yet.</p>}

      {education.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid #d6c7ad",
            padding: "15px",
            marginBottom: "15px"
          }}
        >
          <h3>{item.degree}</h3>
          <p>{item.institution}</p>
          <p>{item.duration}</p>
          <p>{item.description}</p>

          <button onClick={() => handleEdit(item)}>Edit</button>
          <button onClick={() => handleDelete(item.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default EducationManagement;
