import { NavLink } from "react-router-dom";
import vivagritLogo from "../assets/vivagrit-logo.svg";

function Sidebar() {
  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-brand">
        <img
          src={vivagritLogo}
          alt="Vivagrit logo"
          className="sidebar-logo"
        />
      </div>

      <nav className="sidebar-nav">
        <NavLink
          to="/dashboard"
          end
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/dashboard/assessments"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          Assessments
        </NavLink>

        <NavLink
          to="/dashboard/profile"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          Profile
        </NavLink>
      </nav>

      <NavLink to="/" className="nav-item logout">
        Log out
      </NavLink>
    </aside>
  );
}

export default Sidebar;