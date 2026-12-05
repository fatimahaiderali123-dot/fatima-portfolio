
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <span className="logo-monogram">FH</span>

        <span className="logo-divider"></span>

        <span className="logo-name">
          FATIMA HAIDERALI
          <small>PERSONAL PORTFOLIO</small>
        </span>
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/education">Education</Link>
        <Link to="/skills">Skills</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/certificates">Certificates</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="navbar-actions">
        <Link to="/admin" className="navbar-login">
            Admin Login
        </Link>

        <Link to="/contact" className="navbar-button">
            Let's Talk
        </Link>
       </div>
    </nav>
  );
}

export default Navbar;
