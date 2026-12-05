
import { useEffect, useState } from "react";
import "./Projects.css";

const API = "https://fatima-portfolio-wine.vercel.app";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const response = await fetch(`${API}/api/projects`);

        if (!response.ok) {
          throw new Error("Could not load projects.");
        }

        const data = await response.json();
        setProjects(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  return (
    <section className="projects-section">
      <div className="projects-heading">
        <p>MY RECENT WORK</p>
        <h1>Selected <span>Projects</span></h1>
        <p>A collection of my learning journey and creative work.</p>
      </div>

      {loading && <p>Loading projects...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && projects.length === 0 && (
        <p>No projects available yet.</p>
      )}

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={project.id}>
            <span className="project-number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <h2>{project.title}</h2>
            <span className="project-category">{project.category}</span>
            <p>{project.description}</p>

            {project.project_link && (
              <a
                href={project.project_link}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Project
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
