
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">

      <div className="navbar-title">
        <h2>Dashboard</h2>
        <p>Welcome back to Task Flow!</p>
      </div>

      <div className="navbar-right">
        <input
          type="text"
          placeholder="Search tasks..."
          className="search-input"
        />

        <div className="user-profile">
          <div className="user-avatar">M</div>
          <span>Molka</span>
        </div>
      </div>

    </header>
  );
}

export default Navbar;
