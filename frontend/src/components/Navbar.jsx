

import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container">

        <Link className="navbar-brand fw-bold" to="/dashboard">
          🍎 NutriSchool
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nutriNavbar"
          aria-controls="nutriNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="nutriNavbar">
          <div className="navbar-nav ms-auto">

            <Link className="nav-link" to="/dashboard">
              Dashboard
            </Link>

            <Link className="nav-link" to="/meal-menu">
              Daily Meal Menu
            </Link>

            <Link className="nav-link" to="/meal-records">
              Meal Records
            </Link>

            <Link className="nav-link" to="/monthly-reports">
              Monthly Reports
            </Link>

            <Link className="nav-link" to="/comments-suggestions">
              Comments & Suggestions
            </Link>

            <Link className="nav-link" to="/nutrition-officer">
              Nutrition Officer
            </Link>

            <Link className="nav-link" to="/user-management">
              User Management
            </Link>

            <Link className="nav-link" to="/school-settings">
              School Settings
            </Link>

            <Link className="nav-link" to="/">
              Logout
            </Link>

          </div>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;

