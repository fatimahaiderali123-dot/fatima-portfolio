
import { useEffect, useState } from "react";
import "./Certificates.css";

function Certificates() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fatima-portfolio-6k1o.vercel.app/api/certificates")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load certificates");
        }
        return response.json();
      })
      .then((data) => {
        setCertificates(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Certificates error:", error);
        setLoading(false);
      });
  }, []);

  return (
    <section className="certificates-section">
      <div className="certificates-heading">
        <p>MY ACHIEVEMENTS</p>
        <h1>Certificates & <span>Achievements</span></h1>
        <p>Courses, certifications, and milestones in my learning journey.</p>
      </div>

      {loading ? (
        <p>Loading certificates...</p>
      ) : certificates.length === 0 ? (
        <p>No certificates added yet.</p>
      ) : (
        <div className="certificates-grid">
          {certificates.map((certificate) => (
            <div className="certificate-card" key={certificate.id}>
              {certificate.image && (
                <img
                  src={certificate.image}
                  alt={certificate.title}
                />
              )}
              <h2>{certificate.title}</h2>
              <h3>{certificate.organization}</h3>
              <p>{certificate.description}</p>
              <span>{certificate.issue_date}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Certificates;
