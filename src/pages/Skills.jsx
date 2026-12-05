
import { useEffect, useState } from "react";
import "./Skills.css";

function Skills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fatima-portfolio-wine.vercel.app/api/skills")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load skills");
        }
        return response.json();
      })
      .then((data) => {
        setSkills(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Skills error:", error);
        setLoading(false);
      });
  }, []);

  return (
    <section className="skills-section">
      <div className="skills-heading">
        <p>MY TECHNICAL ABILITIES</p>
        <h1>Skills & <span>Expertise</span></h1>
        <p>Technologies and tools I am learning and working with.</p>
      </div>

      {loading ? (
        <p>Loading skills...</p>
      ) : skills.length === 0 ? (
        <p>No skills added yet.</p>
      ) : (
        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill.id}>
              <div className="skill-info">
                <h2>{skill.name}</h2>
                <span>{skill.level}</span>
              </div>

              <div className="skill-progress">
                <div
                  className="skill-progress-fill"
                  style={{ width: `${skill.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Skills;
