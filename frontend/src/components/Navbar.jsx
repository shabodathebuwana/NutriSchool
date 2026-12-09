
import { NavLink, Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: '🏠' },
    { name: 'Daily Meal Menu', path: '/meal-menu', icon: '🍎' },
    { name: 'Meal Records', path: '/meal-records', icon: '📋' },
    { name: 'Monthly Reports', path: '/monthly-reports', icon: '📊' },
    { name: 'Comments & Suggestions', path: '/comments-suggestions', icon: '💬' },
    { name: 'Nutrition Officer', path: '/nutrition-officer', icon: '🥗' },
    { name: 'User Management', path: '/user-management', icon: '👥' },
    { name: 'School Settings', path: '/school-settings', icon: '⚙️' },
  ];

  return (
    <aside className="nutri-sidebar">
      <Link to="/dashboard" className="nutri-brand">
        <span className="nutri-brand-icon">🍎</span>
        <span>NutriSchool</span>
      </Link>

      <div className="nutri-menu-heading">MAIN MENU</div>

      <nav className="nutri-sidebar-menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? 'nutri-nav-link active' : 'nutri-nav-link'
            }
          >
            <span className="nutri-nav-icon">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="nutri-sidebar-bottom">
        <Link to="/" className="nutri-logout-link">
          <span className="nutri-nav-icon">🚪</span>
          <span>Logout</span>
        </Link>
      </div>
    </aside>
  );
}

export default Navbar;
