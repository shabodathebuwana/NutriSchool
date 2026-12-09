

import { useNavigate } from 'react-router-dom';


function Dashboard() {
  const navigate = useNavigate();

  const dashboardItems = [
    {
      title: 'Daily Meal Menu',
      icon: '🍲',
      description: 'Manage and view daily school meal menus.',
      category: 'Meal Management',
      color: 'green',
      path: '/meal-menu',
      button: 'Manage Menu'
    },
    {
      title: 'Meal Records',
      icon: '📊',
      description: "Record boys' and girls' meal counts by class.",
      category: 'Daily Records',
      color: 'blue',
      path: '/meal-records',
      button: 'View Records'
    },
    {
      title: 'Monthly Reports',
      icon: '📄',
      description: 'View and download monthly meal reports.',
      category: 'Reports',
      color: 'orange',
      path: '/monthly-reports',
      button: 'View Reports'
    }
  ];

  return (
    <>
      

      <div className="container-fluid nutri-background min-vh-100 dashboard-page">
        <div className="container py-5">

          {/* Welcome Section */}
          <div className="dashboard-hero mb-5">
            <div>
              <span className="dashboard-label">
                🍀 SCHOOL MEAL MANAGEMENT
              </span>

              <h1>Welcome to NutriSchool!</h1>

              <p>
                Manage school meals, monitor nutrition and support
                healthy students every day.
              </p>
            </div>

            <div className="dashboard-hero-icon">
              🍎
            </div>
          </div>

          {/* Section Heading */}
          <div className="dashboard-section-heading mb-4">
            <div>
              <h3>Explore Your Dashboard</h3>
              <p>Choose a section to manage your school meal programme.</p>
            </div>
          </div>

          {/* Dashboard Cards */}
          <div className="row g-4">

            {dashboardItems.map((item, index) => (
              <div className="col-md-6 col-lg-4" key={item.title}>
                <div
                  className={`dashboard-card dashboard-${item.color}`}
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="dashboard-card-top">
                    <div className="dashboard-icon">
                      {item.icon}
                    </div>

                    <span className="dashboard-card-number">
                      0{index + 1}
                    </span>
                  </div>

                  <span className="dashboard-category">
                    {item.category}
                  </span>

                  <h4>{item.title}</h4>

                  <p>{item.description}</p>

                  <button
                    className="dashboard-action"
                    onClick={() => navigate(item.path)}
                  >
                    {item.button}
                    <span>→</span>
                  </button>
                </div>
              </div>
            ))}

          </div>

          {/* About Section */}
          <div className="dashboard-about mt-5">
            <div className="about-icon">🌱</div>

            <div>
              <h4>About NutriSchool</h4>

              <p>
                NutriSchool helps schools manage daily meal programmes,
                monitor class-wise meal counts and improve children's
                nutrition through better meal management.
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="dashboard-footer">
            <span>🍎 NutriSchool</span>
            <span>Supporting healthy school communities</span>
          </div>

        </div>
      </div>
    </>
  );
}

export default Dashboard;
