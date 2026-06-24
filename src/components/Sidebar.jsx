import {
  FaTachometerAlt,
  FaUsers,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <h2>CRM</h2>
      </div>

      <ul className="sidebar-menu">

        <li className="active">
          <FaTachometerAlt />
          <span>Dashboard</span>
        </li>

        <li>
          <FaUsers />
          <span>Customers</span>
        </li>

        <li>
          <FaChartBar />
          <span>Reports</span>
        </li>

        <li>
          <FaCog />
          <span>Settings</span>
        </li>

      </ul>

      <div className="sidebar-footer">
        <button className="logout-btn">
          <FaSignOutAlt />
          Logout
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;