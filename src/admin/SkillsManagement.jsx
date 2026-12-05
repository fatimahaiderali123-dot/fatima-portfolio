
import { useEffect, useState } from "react";

const API = "https://fatima-portfolio-6k1o.vercel.app";

function SkillsManagement() {
  const token = localStorage.getItem("eloraToken");

  const [skills, setSkills] = useState([]);
  const [editingSkillId, setEditingSkillId] = useState(null);
  const [message, setMessage] = useState("");

  const [skillData, setSkillData] = useState({
    name: "",
    level: "Learning",
    percentage: ""
  });

  const loadSkills = async () => {
    try {
      const response = await fetch(`${API}/api/admin/skills`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await response.json();

      if (response.ok) {
        setSkills(data);
      } else {
        setMessage(data.message || "Could not load skills.");
      }
    } catch {
      setMessage("Cannot connect to the backend.");
    }
  };

  useEffect(() => {
    loadSkills();
  }, []);

  const handleChange = (e) => {
    setSkillData({
      ...skillData,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setEditingSkillId(null);
    setSkillData({
      name: "",
      level: "Learning",
      percentage: ""
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const url = editingSkillId
      ? `${API}/api/admin/skills/${editingSkillId}`
      : `${API}/api/admin/skills`;

    try {
      const response = await fetch(url, {
        method: editingSkillId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(skillData)
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Operation failed.");
        return;
      }

      setMessage(data.message);
      resetForm();
      loadSkills();
    } catch {
      setMessage("Cannot connect to the backend.");
    }
  };

  const handleEdit = (skill) => {
    setEditingSkillId(skill.id);

    setSkillData({
      name: skill.name || "",
      level: skill.level || "Learning",
      percentage: skill.percentage ?? ""
    });

    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this skill?")) {
      return;
    }

    try {
      const response = await fetch(`${API}/api/admin/skills/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Delete failed.");
        return;
      }

      setMessage(data.message);
      loadSkills();
    } catch {
      setMessage("Cannot connect to the backend.");
    }
  };

  return (
    <div id="skills">
      <h2>Manage Skills</h2>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <label>Skill Name</label>
        <input
          name="name"
          value={skillData.name}
          onChange={handleChange}
          placeholder="Example: HTML"
          required
        />

        <label>Skill Level</label>
        <select
          name="level"
          value={skillData.level}
          onChange={handleChange}
          required
        >
          <option value="Basic">Basic</option>
          <option value="Learning">Learning</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

        <label>Skill Percentage (0–100)</label>
        <input
          type="number"
          name="percentage"
          min="0"
          max="100"
          value={skillData.percentage}
          onChange={handleChange}
          placeholder="Example: 75"
          required
        />

        <button type="submit">
          {editingSkillId ? "Update Skill" : "Add Skill"}
        </button>

        {editingSkillId && (
          <button type="button" onClick={resetForm}>
            Cancel Edit
          </button>
        )}
      </form>

      <h2>All Skills</h2>

      {skills.length === 0 && <p>No skills added yet.</p>}

      {skills.map((skill) => (
        <div
          key={skill.id}
          style={{
            border: "1px solid #d6c7ad",
            padding: "15px",
            marginBottom: "15px"
          }}
        >
          <h3>{skill.name}</h3>
          <p>Level: {skill.level}</p>
          <p>Percentage: {skill.percentage}%</p>

          <button onClick={() => handleEdit(skill)}>Edit</button>
          <button onClick={() => handleDelete(skill.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default SkillsManagement;
