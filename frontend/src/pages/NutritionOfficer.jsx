
import { useState } from 'react';
import Navbar from '../components/Navbar';

function NutritionOfficer() {
  const [recommendations, setRecommendations] = useState('');
  const [recommendedMenu, setRecommendedMenu] = useState('');

  const [menus] = useState([
    {
      id: 1,
      date: '2026-11-06',
      grade: 'Grade 1',
      supplier: 'Supplier A',
      type: 'Regular',
      foods: 'Red rice, dhal curry, beans, banana'
    },
    {
      id: 2,
      date: '2026-11-06',
      grade: 'Grade 2',
      supplier: 'Supplier B',
      type: 'Regular',
      foods: 'Rice, fish curry, cabbage, papaya'
    },
    {
      id: 3,
      date: '2026-11-06',
      grade: 'Grade 3',
      supplier: 'Supplier C',
      type: 'Alternative',
      foods: 'String hoppers, egg, fruit'
    }
  ]);

  const handleRecommendation = (e) => {
    e.preventDefault();

    alert('Recommendation submitted successfully!');
    setRecommendations('');
  };

  const handleMenuSubmit = (e) => {
    e.preventDefault();

    alert('Recommended meal menu submitted successfully!');
    setRecommendedMenu('');
  };

  return (
    <>
      <Navbar />

      <div className="container-fluid nutri-background min-vh-100 p-4">
        <div className="container">

          <div className="mb-4">
            <h2 className="fw-bold text-success">
              Nutrition Officer Dashboard
            </h2>
            <p className="text-secondary">
              Review school meals and provide nutritional guidance.
            </p>
          </div>

          {/* Daily Menus */}
          <div className="card shadow-sm rounded-4 p-4 mb-4">
            <h5 className="fw-bold text-success mb-3">
              Daily Meal Menus
            </h5>

            <div className="table-responsive">
              <table className="table table-bordered table-hover align-middle">
                <thead className="table-success">
                  <tr>
                    <th>Date</th>
                    <th>Grade</th>
                    <th>Supplier</th>
                    <th>Meal Type</th>
                    <th>Food Items</th>
                  </tr>
                </thead>

                <tbody>
                  {menus.map((menu) => (
                    <tr key={menu.id}>
                      <td>{menu.date}</td>
                      <td>{menu.grade}</td>
                      <td>{menu.supplier}</td>
                      <td>
                        <span className={`badge ${
                          menu.type === 'Regular'
                            ? 'bg-success'
                            : 'bg-warning text-dark'
                        }`}>
                          {menu.type}
                        </span>
                      </td>
                      <td>{menu.foods}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Nutritional Recommendations */}
          <div className="card shadow-sm rounded-4 p-4 mb-4">
            <h5 className="fw-bold text-success mb-3">
              Add Nutritional Recommendations
            </h5>

            <form onSubmit={handleRecommendation}>
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Select Grade
                </label>

                <select className="form-select" required>
                  <option value="">Choose Grade</option>
                  <option>Grade 1</option>
                  <option>Grade 2</option>
                  <option>Grade 3</option>
                  <option>Grade 4</option>
                  <option>Grade 5</option>
                  <option>All Grades</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Recommendation
                </label>

                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Enter nutritional recommendations..."
                  value={recommendations}
                  onChange={(e) =>
                    setRecommendations(e.target.value)
                  }
                  required
                />
              </div>

              <button type="submit" className="btn btn-success px-4">
                Submit Recommendation
              </button>
            </form>
          </div>

          {/* Recommended Meal Menu */}
          <div className="card shadow-sm rounded-4 p-4">
            <h5 className="fw-bold text-success mb-3">
              Recommend a Healthy Meal Menu
            </h5>

            <form onSubmit={handleMenuSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Recommended Meal Menu
                </label>

                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Example: Red rice, dhal curry, vegetables and fruit..."
                  value={recommendedMenu}
                  onChange={(e) =>
                    setRecommendedMenu(e.target.value)
                  }
                  required
                />
              </div>

              <button type="submit" className="btn btn-success px-4">
                Submit Recommended Menu
              </button>
            </form>
          </div>

          <p className="text-secondary small mt-3">
            Note: Sample meal records are displayed for frontend testing.
            Recommendations will be permanently saved after backend integration.
          </p>

        </div>
      </div>
    </>
  );
}

export default NutritionOfficer;
