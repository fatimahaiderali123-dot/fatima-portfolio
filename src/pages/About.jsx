import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-content">
        <p className="about-label">GET TO KNOW ME</p>

        <h2>
          A Little About <span>Myself</span>
        </h2>

        <p className="about-description">
          I am a Computer Science student with a passion
          for technology, creativity, and web development.
          I enjoy learning new skills and transforming ideas
          into meaningful digital experiences.
        </p>

        <p className="about-description">
          My goal is to grow as a developer, build
          innovative projects, and continuously improve
          my technical and creative abilities.
        </p>

        <div className="about-details">
          <div>
            <span>EDUCATION</span>
            <h3>BS Computer Science</h3>
          </div>

          <div>
            <span>INTEREST</span>
            <h3>Web Development</h3>
          </div>
        </div>

        <Link to="/contact" className="about-button">
  Let's Connect
</Link>
      </div>

      <div className="about-image-area">
        <div className="about-image-frame">
        <img
            src="/images/fatima-profile.png"
            alt="Fatima profile portrait"
        />
        <p>CREATIVITY & TECHNOLOGY</p>
        </div>
      </div>
    </section>
  );
}

export default About;
