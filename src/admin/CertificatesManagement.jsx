
import { useEffect, useState } from "react";
import "./CertificatesManagement.css";

const API = "https://fatima-portfolio-wine.vercel.app";

function CertificatesManagement() {
  const token = localStorage.getItem("eloraToken");

  const [certificates, setCertificates] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    organization: "",
    issue_date: "",
    description: "",
    image: ""
  });

  const loadCertificates = async () => {
    try {
      const response = await fetch(`${API}/api/admin/certificates`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await response.json();

      if (response.ok) {
        setCertificates(data);
      } else {
        setMessage(data.message || "Could not load certificates.");
      }
    } catch {
      setMessage("Cannot connect to the backend.");
    }
  };

  useEffect(() => {
    loadCertificates();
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
      organization: "",
      issue_date: "",
      description: "",
      image: ""
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const url = editingId
      ? `${API}/api/admin/certificates/${editingId}`
      : `${API}/api/admin/certificates`;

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
      loadCertificates();
    } catch {
      setMessage("Cannot connect to the backend.");
    }
  };

  const handleEdit = (certificate) => {
    setEditingId(certificate.id);

    setFormData({
      title: certificate.title || "",
      organization: certificate.organization || "",
      issue_date: certificate.issue_date
        ? String(certificate.issue_date).slice(0, 10)
        : "",
      description: certificate.description || "",
      image: certificate.image || ""
    });

    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this certificate?")) {
      return;
    }

    try {
      const response = await fetch(
        `${API}/api/admin/certificates/${id}`,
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
      loadCertificates();
    } catch {
      setMessage("Cannot connect to the backend.");
    }
  };

  return (
    <div id="certificates">
      <h2>Manage Certificates</h2>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <label>Certificate Title</label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter certificate title"
          required
        />

        <label>Organization</label>
        <input
          name="organization"
          value={formData.organization}
          onChange={handleChange}
          placeholder="Enter issuing organization"
          required
        />

        <label>Issue Date</label>
        <input
          type="date"
          name="issue_date"
          value={formData.issue_date}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter certificate details"
        />

        <label>Certificate Image URL</label>
        <input
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="Enter image URL (optional)"
        />

        <button type="submit">
          {editingId ? "Update Certificate" : "Add Certificate"}
        </button>

        {editingId && (
          <button type="button" onClick={resetForm}>
            Cancel Edit
          </button>
        )}
      </form>

      <h2>All Certificates</h2>

      {certificates.length === 0 && <p>No certificates added yet.</p>}

      {certificates.map((certificate) => (
        <div
          key={certificate.id}
          style={{
            border: "1px solid #d6c7ad",
            padding: "15px",
            marginBottom: "15px"
          }}
        >
          <h3>{certificate.title}</h3>
          <p>{certificate.organization}</p>
          <p>
            {certificate.issue_date
              ? String(certificate.issue_date).slice(0, 10)
              : ""}
          </p>
          <p>{certificate.description}</p>

          {certificate.image && (
            <img
              src={certificate.image}
              alt={certificate.title}
              style={{ width: "150px", marginTop: "10px" }}
            />
          )}

          <button onClick={() => handleEdit(certificate)}>Edit</button>
          <button onClick={() => handleDelete(certificate.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default CertificatesManagement;
