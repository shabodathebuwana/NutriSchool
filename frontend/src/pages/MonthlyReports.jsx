
import { useState } from 'react';


function MonthlyReports() {
  const [month, setMonth] = useState('2026-11');
  const [grade, setGrade] = useState('');
  const [showReport, setShowReport] = useState(false);
  const [schoolDays, setSchoolDays] = useState('20');

  // Sample records for frontend testing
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

  // Filter records
  const filteredRecords = mealRecords.filter((item) => {
    return item.grade === grade && item.date.startsWith(month);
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
    (item) => item.type === 'Regular'
  ).length;

  const alternativeMeals = filteredRecords.filter(
    (item) => item.type === 'Alternative'
  ).length;

  // Generate report
  const handleGenerate = (e) => {
    e.preventDefault();

    if (!grade || !month || schoolDays === '') {
      alert('Please complete all report details.');
      return;
    }

    setShowReport(true);
  };

  // Print or save as PDF
  const handleDownloadPDF = () => {
    window.print();
  };

  // Display month in a readable format
  const formattedMonth = month
    ? new Date(`${month}-01T00:00:00`).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric'
      })
    : '';

  return (
    <>
      <style>{`
        @media print {
          @page {
            size: A4 landscape;
            margin: 12mm;
          }

          body {
            background: white !important;
            color: #222 !important;
          }

          .navbar,
          .no-print {
            display: none !important;
          }

          .nutri-background {
            background: white !important;
            padding: 0 !important;
            min-height: auto !important;
          }

          .report-print-area {
            display: block !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          .report-print-area .card {
            box-shadow: none !important;
            break-inside: avoid;
            border: 1px solid #ddd !important;
          }

          .report-print-area h2,
          .report-print-area h4,
          .report-print-area h5 {
            color: #176B45 !important;
          }

          .report-print-area .table {
            font-size: 10px !important;
          }

          .report-print-area .table-responsive {
            overflow: visible !important;
          }

          .report-print-area table {
            width: 100% !important;
          }

          .report-print-area tr {
            break-inside: avoid;
          }
        }
      `}</style>

      

      <div className="container-fluid nutri-background min-vh-100 p-4">
        <div className="container">

          {/* Page Heading */}
          <div className="mb-4 no-print">
            <h2 className="fw-bold text-success">
              Monthly Meal Reports
            </h2>

            <p className="text-secondary">
              Generate a separate monthly report for each grade.
            </p>
          </div>

          {/* Report Selection Form */}
          <div className="card shadow-sm rounded-4 p-4 mb-4 no-print">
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
                className="btn btn-success px-4 mt-4 shadow"
              >
                Generate Report
              </button>
            </form>
          </div>

          {/* Generated Report */}
          {showReport && (
            <div className="report-print-area">

              {/* Report Header */}
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                <div>
                  <h2 className="fw-bold text-success">
                    🍎 NutriSchool
                  </h2>

                  <h4 className="fw-bold text-success mt-3">
                    {grade} Monthly Meal Report
                  </h4>

                  <p className="text-secondary mb-0">
                    Report Period: {formattedMonth}
                  </p>
                </div>

                <button
                  type="button"
                  className="btn btn-danger px-4 shadow no-print"
                  onClick={handleDownloadPDF}
                >
                  📄 Download PDF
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
                              <span
                                className={`badge ${
                                  item.type === 'Regular'
                                    ? 'bg-success'
                                    : 'bg-warning text-dark'
                                }`}
                              >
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

              {/* Report Summary */}
              <div className="card shadow-sm rounded-4 p-4">

                <h5 className="fw-bold text-success mb-3">
                  Report Summary
                </h5>

                <p>
                  <strong>Grade:</strong> {grade}
                </p>

                <p>
                  <strong>Month:</strong> {formattedMonth}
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
                This report currently uses sample records for frontend testing.
              </p>

            </div>
          )}

        </div>
      </div>
    </>
  );
}

export default MonthlyReports;
