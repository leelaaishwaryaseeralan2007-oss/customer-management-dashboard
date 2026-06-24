import {
  FaSearch,
  FaBell,
  FaUserCircle
} from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="navbar-left">
        <h2>Customer Dashboard</h2>
      </div>

      <div className="navbar-right">

        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search customers..."
          />
        </div>

        <FaBell className="nav-icon" />

        <div className="profile">

          <FaUserCircle className="profile-icon" />

          <div>
            <h4>Admin</h4>
            <p>Administrator</p>
          </div>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;