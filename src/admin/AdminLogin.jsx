
import { useState } from "react";
import { useNavigate, Navigate, Link } from "react-router-dom";
import "./AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();
  const existingToken = localStorage.getItem("eloraToken");

    if (existingToken) {
    return <Navigate to="/admin/dashboard" replace />;
    }

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("https://fatima-portfolio-wine.vercel.app/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed.");
        return;
      }

      localStorage.setItem("eloraToken", data.token);
      localStorage.setItem("portfolioAdmin", JSON.stringify(data.admin));

      alert("Login successful! Welcome " + data.admin.name);

      navigate("/admin/dashboard");
    } catch (err) {
      setError("Cannot connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="admin-login-section">
      <div className="admin-login-card">
         <Link to="/" className="login-view-website">
        ← View Website
      </Link>
      
        <div className="admin-logo">FH</div>

        <p className="admin-label">PRIVATE ADMINISTRATION</p>

        <h1>Welcome <span>Back</span></h1>

        <p className="admin-description">
          Sign in to manage your personal portfolio.
        </p>

        <form className="admin-login-form" onSubmit={handleLogin}>
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p style={{ color: "red" }}>{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p className="admin-footer">
          FATIMA HAIDERALI · PERSONAL PORTFOLIO
        </p>
      </div>
    </section>
  );
}

export default AdminLogin;
