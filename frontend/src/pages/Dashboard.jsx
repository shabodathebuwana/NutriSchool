
import Navbar from '../components/Navbar';

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="container-fluid nutri-background min-vh-100 p-4">

        {/* Welcome Section */}
        <div className="container">
          <div className="bg-success text-white rounded-4 p-4 mb-4 shadow">
            <h2 className="fw-bold">
              Welcome to NutriSchool!
            </h2>
            <p className="text-white fw-semibold">
            Manage school meals, monitor nutrition and support healthy students.
            </p>
    
          </div>

          {/* Dashboard Summary Cards */}
          <div className="row g-4">

            <div className="col-md-4">
              <div className="card border-0 shadow-sm rounded-4 p-3 h-100">
                <div className="d-flex justify-content-between">
                  <h5 className="fw-bold">Daily Meal Menu</h5>
                  <span className="fs-3">🍲</span>
                </div>
                <p className="text-secondary">
                  Manage and view daily school meal menus.
                </p>
                <span className="badge bg-success align-self-start">
                  Meal Management
                </span>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm rounded-4 p-3 h-100">
                <div className="d-flex justify-content-between">
                  <h5 className="fw-bold">Meal Records</h5>
                  <span className="fs-3">📊</span>
                </div>
                <p className="text-secondary">
                  Record boys' and girls' meal counts by class.
                </p>
                <span className="badge bg-primary align-self-start">
                  Daily Records
                </span>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm rounded-4 p-3 h-100">
                <div className="d-flex justify-content-between">
                  <h5 className="fw-bold">Monthly Reports</h5>
                  <span className="fs-3">📄</span>
                </div>
                <p className="text-secondary">
                  View and download monthly meal reports.
                </p>
                <span className="badge bg-warning text-dark align-self-start">
                  Reports
                </span>
              </div>
            </div>

          </div>

          {/* Information Section */}
          <div className="card border-0 shadow-sm rounded-4 p-4 mt-4">
            <h4 className="fw-bold text-success">
              About NutriSchool
            </h4>
            <p className="text-secondary mb-0">
              NutriSchool helps schools manage daily meal
              programmes, monitor class-wise meal counts
              and improve children's nutrition.
            </p>
          </div>

        </div>
      </div>
    </>
  );
}

export default Dashboard;

