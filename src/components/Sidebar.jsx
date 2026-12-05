
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-logo">
        <h2>Task Flow</h2>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">

        <NavLink to="/" className="nav-link">
          Dashboard
        </NavLink>

        <NavLink to="/tasks" className="nav-link">
          All Tasks
        </NavLink>

        <NavLink to="/completed" className="nav-link">
          Completed
        </NavLink>

      </nav>

      {/* Logout */}
      <div className="sidebar-bottom">
        <button className="logout-btn">
          Logout
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;
