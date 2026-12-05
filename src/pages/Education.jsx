
import { useEffect, useState } from "react";
import "./Education.css";

function Education() {
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fatima-portfolio-wine.vercel.app/api/education")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load education");
        }
        return response.json();
      })
      .then((data) => {
        setEducation(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Education error:", error);
        setLoading(false);
      });
  }, []);

  return (
    <section className="education-section">
      <div className="education-heading">
        <p>MY ACADEMIC BACKGROUND</p>
        <h1>Education <span>& Learning</span></h1>
        <p className="education-intro">
          My educational journey and the knowledge I am
          building along the way.
        </p>
      </div>

      {loading ? (
        <p>Loading education...</p>
      ) : education.length === 0 ? (
        <p>No education records added yet.</p>
      ) : (
        education.map((item) => (
          <div className="education-card" key={item.id}>
            <span className="education-year">{item.duration}</span>
            <h2>{item.degree}</h2>
            <h3>{item.institution}</h3>
            <p>{item.description}</p>
            <span className="education-status">EDUCATION</span>
          </div>
        ))
      )}
    </section>
  );
}

export default Education;
