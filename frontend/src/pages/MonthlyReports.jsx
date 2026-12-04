
import { useState } from 'react';
import Navbar from '../components/Navbar';

function MonthlyReports() {
  const [month, setMonth] = useState('2026-11');
  const [grade, setGrade] = useState('');
  const [showReport, setShowReport] = useState(false);
  const [schoolDays, setSchoolDays] = useState('20');

  // Sample daily meal records for frontend testing
  const mealRecords = [
    {
      date: '2026-11-02',
      grade: 'Grade 1',
      boys: 20,
      girls: 18,
      type: 'Regular',
      rice: 'Red rice',
      foods: 'Dhal curry, beans, banana',
      supplier: 'Supplier A',
      reason: '-'
    },
    {
      date: '2026-11-02',
      grade: 'Grade 2',
      boys: 22,
      girls: 19,
      type: 'Regular',
      rice: 'White rice',
      foods: 'Fish curry, cabbage, papaya',
      supplier: 'Supplier B',
      reason: '-'
    },
    {
      date: '2026-11-03',
      grade: 'Grade 1',
      boys: 20,
      girls: 18,
      type: 'Alternative',
      rice: '-',
      foods: 'String hoppers, dhal curry, banana',
      supplier: 'Supplier A',
      reason: 'Rice was unavailable'
    },
    {
      date: '2026-11-03',
      grade: 'Grade 2',
      boys: 22,
      girls: 19,
      type: 'Regular',
      rice: 'Red rice',
      foods: 'Egg curry, pumpkin, orange',
      supplier: 'Supplier B',
      reason: '-'
    },
    {
      date: '2026-11-04',
      grade: 'Grade 2',
      boys: 22,
      girls: 19,
      type: 'Alternative',
      rice: '-',
      foods: 'Bread, egg, fruit',
      supplier: 'Supplier B',
      reason: 'Regular meal ingredients were unavailable'
    },
    {
      date: '2026-11-04',
      grade: 'Grade 1',
      boys: 20,
      girls: 18,
      type: 'Regular',
      rice: 'Red rice',
      foods: 'Green gram, vegetables, banana',
      supplier: 'Supplier A',
      reason: '-'
    }
  ];

  // Get records for selected grade and month
  const filteredRecords = mealRecords.filter((item) => {
    return (
      item.grade === grade &&
      item.date.startsWith(month)
    );
  });

  // Calculate totals
  const totalBoys = filteredRecords.reduce(
    (sum, item) => sum + item.boys, 0
  );

  const totalGirls = filteredRecords.reduce(
    (sum, item) => sum + item.girls, 0
  );

  const totalMeals = totalBoys + totalGirls;

  const regularMeals = filteredRecords.filter(
    item => item.type === 'Regular'
  ).length;

  const alternativeMeals = filteredRecords.filter(
    item => item.type === 'Alternative'
  ).length;

  const handleGenerate = (e) => {
    e.preventDefault();

    if (!grade || !month) {
      alert('Please select month and grade.');
      return;
    }

    setShowReport(true);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <Navbar />

      <div className="container-fluid nutri-background min-vh-100 p-4">
        <div className="container">

          {/* Heading */}
          <div className="mb-4">
            <h2 className="fw-bold text-success">
              Monthly Meal Reports
            </h2>
            <p className="text-secondary">
              Generate a separate monthly report for each grade.
            </p>
          </div>

          {/* Selection Form */}
          <div className="card shadow-sm rounded-4 p-4 mb-4">
            <h5 className="fw-bold text-success mb-3">
              Select Report Details
            </h5>

            <form onSubmit={handleGenerate}>
              <div className="row g-3">

                <div className="col-md-4">
                  <label className="form-label fw-semibold">
                    Select Month
                  </label>

                  <input
                    type="month"
                    className="form-control"
                    value={month}
                    onChange={(e) => {
                      setMonth(e.target.value);
                      setShowReport(false);
                    }}
                    required
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold">
                    Select Grade
                  </label>

                  <select
                    className="form-select"
                    value={grade}
                    onChange={(e) => {
                      setGrade(e.target.value);
                      setShowReport(false);
                    }}
                    required
                  >
                    <option value="">Choose Grade</option>
                    <option value="Grade 1">Grade 1</option>
                    <option value="Grade 2">Grade 2</option>
                    <option value="Grade 3">Grade 3</option>
                    <option value="Grade 4">Grade 4</option>
                    <option value="Grade 5">Grade 5</option>
                  </select>
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold">
                    Days School Held
                  </label>

                  <input
                    type="number"
                    min="0"
                    className="form-control"
                    value={schoolDays}
                    onChange={(e) => setSchoolDays(e.target.value)}
                    required
                  />
                </div>

              </div>

              <button
                type="submit"
                className="btn btn-success px-4 mt-4"
              >
                Generate Report
              </button>
            </form>
          </div>

          {/* Generated Report */}
          {showReport && (
            <>
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                <div>
                  <h4 className="fw-bold text-success">
                    {grade} Monthly Report
                  </h4>
                  <p className="text-secondary mb-0">
                    Report for {month}
                  </p>
                </div>

                <button
                  className="btn btn-success px-4"
                  onClick={handlePrint}
                >
                  Print / Save PDF
                </button>
              </div>

              {/* Summary Cards */}
              <div className="row g-3 mb-4">

                <div className="col-md-3">
                  <div className="card shadow-sm rounded-4 p-4 h-100">
                    <p className="text-secondary mb-2">
                      School Days
                    </p>
                    <h2 className="fw-bold text-success">
                      {schoolDays}
                    </h2>
                  </div>
                </div>

                <div className="col-md-3">
                  <div className="card shadow-sm rounded-4 p-4 h-100">
                    <p className="text-secondary mb-2">
                      Total Boys
                    </p>
                    <h2 className="fw-bold text-primary">
                      {totalBoys}
                    </h2>
                  </div>
                </div>

                <div className="col-md-3">
                  <div className="card shadow-sm rounded-4 p-4 h-100">
                    <p className="text-secondary mb-2">
                      Total Girls
                    </p>
                    <h2 className="fw-bold text-warning">
                      {totalGirls}
                    </h2>
                  </div>
                </div>

                <div className="col-md-3">
                  <div className="card shadow-sm rounded-4 p-4 h-100">
                    <p className="text-secondary mb-2">
                      Total Meals
                    </p>
                    <h2 className="fw-bold text-success">
                      {totalMeals}
                    </h2>
                  </div>
                </div>

              </div>

              {/* Meal Summary */}
              <div className="row g-3 mb-4">
                <div className="col-md-6">
                  <div className="card shadow-sm rounded-4 p-4">
                    <p className="text-secondary mb-1">
                      Regular Meals
                    </p>
                    <h3 className="fw-bold text-success">
                      {regularMeals}
                    </h3>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="card shadow-sm rounded-4 p-4">
                    <p className="text-secondary mb-1">
                      Alternative Meals
                    </p>
                    <h3 className="fw-bold text-warning">
                      {alternativeMeals}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Daily Meal Details */}
              <div className="card shadow-sm rounded-4 p-4 mb-4">
                <h5 className="fw-bold text-success mb-3">
                  Daily Meal Details - {grade}
                </h5>

                {filteredRecords.length > 0 ? (
                  <div className="table-responsive">
                    <table className="table table-bordered table-hover align-middle">
                      <thead className="table-success">
                        <tr>
                          <th>Date</th>
                          <th>Boys</th>
                          <th>Girls</th>
                          <th>Total</th>
                          <th>Meal Type</th>
                          <th>Rice</th>
                          <th>Other Food Items</th>
                          <th>Supplier</th>
                          <th>Reason for Change</th>
                        </tr>
                      </thead>

                      <tbody>
                        {filteredRecords.map((item, index) => (
                          <tr key={index}>
                            <td>{item.date}</td>
                            <td>{item.boys}</td>
                            <td>{item.girls}</td>
                            <td className="fw-bold">
                              {item.boys + item.girls}
                            </td>
                            <td>
                              <span className={`badge ${
                                item.type === 'Regular'
                                  ? 'bg-success'
                                  : 'bg-warning text-dark'
                              }`}>
                                {item.type}
                              </span>
                            </td>
                            <td>{item.rice}</td>
                            <td>{item.foods}</td>
                            <td>{item.supplier}</td>
                            <td>{item.reason}</td>
                          </tr>
                        ))}
                      </tbody>

                    </table>
                  </div>
                ) : (
                  <div className="alert alert-info mb-0">
                    No meal records found for this grade and month.
                  </div>
                )}
              </div>

              {/* Report Footer */}
              <div className="card shadow-sm rounded-4 p-4">
                <h5 className="fw-bold text-success mb-3">
                  Report Summary
                </h5>

                <p>
                  <strong>Grade:</strong> {grade}
                </p>

                <p>
                  <strong>Month:</strong> {month}
                </p>

                <p>
                  <strong>Days School Held:</strong> {schoolDays}
                </p>

                <p>
                  <strong>Total Students Receiving Meals:</strong> {totalMeals}
                </p>

                <p className="mb-0">
                  <strong>Meal Records:</strong> {filteredRecords.length}
                </p>
              </div>

              <p className="text-secondary small mt-3">
                Note: This page currently uses sample records for testing.
                Actual records will be loaded from the database after backend integration.
              </p>
            </>
          )}

        </div>
      </div>
    </>
  );
}

export default MonthlyReports;


