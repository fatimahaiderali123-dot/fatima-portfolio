
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <section className="home-section" id="home">
      <div className="home-content">
        <p className="home-label">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hello, I'm <span>Fatima</span>.
          <br />
          A Creative Developer.
        </h1>

        <p className="home-description">
          I am a Computer Science student passionate about
          web development, technology, and creating beautiful
          digital experiences.
        </p>

        <div className="home-buttons">
          <Link to="/projects" className="home-primary-btn">
            View My Projects
          </Link>

          <Link to="/contact" className="home-secondary-btn">
            Contact Me
          </Link>
        </div>

        <p className="home-note">
          BUILDING MY FUTURE THROUGH TECHNOLOGY.
        </p>
      </div>

      <div className="home-image-area">
        <div className="home-image-card">
          <div className="home-initials">FH</div>
          <p>FATIMA HAIDERALI</p>
          <span>ASPIRING FULL-STACK DEVELOPER</span>
        </div>

        <div className="home-decoration"></div>
      </div>
    </section>
  );
}

export default Home;
