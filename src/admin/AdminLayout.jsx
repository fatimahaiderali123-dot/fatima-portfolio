
import { Navigate, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminLayout() {
  const token = localStorage.getItem("eloraToken");
  const navigate = useNavigate();
  const location = useLocation();

  // Allow the login page without authentication
  if (!token && location.pathname !== "/admin") {
    return <Navigate to="/admin" replace />;
  }

  // Show login page without the admin sidebar
  if (location.pathname === "/admin") {
    return <Outlet />;
  }

  const handleLogout = () => {
    localStorage.removeItem("eloraToken");
    localStorage.removeItem("portfolioAdmin");
    navigate("/admin");
  };

  return (
    <section className="admin-dashboard">
      <aside className="admin-sidebar">
        <h2>FH</h2>
        <p>ADMIN PANEL</p>

        <nav>
        <NavLink to="/" className="admin-view-website">
            <span>←</span> View Website
        </NavLink>

        <NavLink to="/admin/dashboard">Dashboard</NavLink>
        <NavLink to="/admin/projects">Manage Projects</NavLink>
        <NavLink to="/admin/skills">Manage Skills</NavLink>
        <NavLink to="/admin/education">Manage Education</NavLink>
        <NavLink to="/admin/certificates">Certificates</NavLink>
        <NavLink to="/admin/messages">Messages</NavLink>
        </nav>
      </aside>

      <main className="admin-main">
        <div className="admin-topbar">
          <div>
            <p>WELCOME BACK</p>
            <h1>Admin Panel</h1>
          </div>

          <button className="admin-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <Outlet />
      </main>
    </section>
  );
}

export default AdminLayout;
