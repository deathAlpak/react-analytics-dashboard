import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <NavLink to="/">Dashboard</NavLink>
      <NavLink to="/users">Users</NavLink>
      <NavLink to="/sales">Sales</NavLink>
      <NavLink to="/settings">Settings</NavLink>
    </aside>
  );
}

export default Sidebar;
