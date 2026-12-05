
import { useEffect, useState } from "react";

const API = "https://fatima-portfolio-6k1o.vercel.app";

function AdminDashboard() {
  const token = localStorage.getItem("eloraToken");

  const [projectCount, setProjectCount] = useState(0);
  const [skillCount, setSkillCount] = useState(0);
  const [educationCount, setEducationCount] = useState(0);
  const [messageCount, setMessageCount] = useState(0);
  const [certificateCount, setCertificateCount] = useState(0);

  useEffect(() => {
    const loadCounts = async () => {
      try {
        const headers = {
          Authorization: `Bearer ${token}`
        };

        const [
        projectsResponse,
        skillsResponse,
        educationResponse,
        messagesResponse,
        certificatesResponse
        ] = await Promise.all([
        fetch(`${API}/api/admin/projects`, { headers }),
        fetch(`${API}/api/admin/skills`, { headers }),
        fetch(`${API}/api/admin/education`, { headers }),
        fetch(`${API}/api/admin/messages`, { headers }),
        fetch(`${API}/api/admin/certificates`, { headers })
        ]);

        if (projectsResponse.ok) {
          const data = await projectsResponse.json();
          setProjectCount(data.length);
        }

        if (skillsResponse.ok) {
          const data = await skillsResponse.json();
          setSkillCount(data.length);
        }

        if (educationResponse.ok) {
          const data = await educationResponse.json();
          setEducationCount(data.length);
        }

        if (messagesResponse.ok) {
          const data = await messagesResponse.json();
          setMessageCount(data.length);
        }
        if (certificatesResponse.ok) {
            const data = await certificatesResponse.json();
            setCertificateCount(data.length);
            }
      } catch (error) {
        console.error("Could not load dashboard statistics:", error);
      }
    };

    if (token) {
      loadCounts();
    }
  }, [token]);

  return (
    <>
      <div className="admin-stats">
        <div className="admin-stat-card">
          <span>{String(projectCount).padStart(2, "0")}</span>
          <h3>Projects</h3>
        </div>

        <div className="admin-stat-card">
          <span>{String(skillCount).padStart(2, "0")}</span>
          <h3>Skills</h3>
        </div>

        <div className="admin-stat-card">
          <span>{String(educationCount).padStart(2, "0")}</span>
          <h3>Education</h3>
        </div>

        <div className="admin-stat-card">
          <span>{String(messageCount).padStart(2, "0")}</span>
          <h3>Messages</h3>
        </div>
        <div className="admin-stat-card">
            <span>{String(certificateCount).padStart(2, "0")}</span>
            <h3>Certificates</h3>
        </div>
      </div>

        <div className="admin-welcome-card">
        <p className="welcome-label">YOUR PERSONAL WORKSPACE</p>
        <h2>Welcome to Your Portfolio.</h2>
        <p>
            Manage your projects, skills, education, certificates,
            and contact messages from one place.
        </p>
        </div>
    </>
  );
}

export default AdminDashboard;
