
import { useState } from 'react';
import Navbar from '../components/Navbar';

function MealRecords() {
  const [date, setDate] = useState('');
  const [grade, setGrade] = useState('');
  const [boys, setBoys] = useState('');
  const [girls, setGirls] = useState('');

  const total = Number(boys || 0) + Number(girls || 0);

  const handleSubmit = (e) => {
    e.preventDefault();

    const record = {
      date,
      grade,
      boys: Number(boys),
      girls: Number(girls),
      total
    };

    console.log('Daily Meal Record:', record);
    alert('Meal record added successfully!');

    setGrade('');
    setBoys('');
    setGirls('');
  };

  return (
    <>
      <Navbar />

      <div className="container-fluid nutri-background min-vh-100 p-4">
        <div className="container">

          <h2 className="fw-bold text-success mb-2">
            Daily Meal Records
          </h2>

          <p className="text-secondary mb-4">
            Record the number of boys and girls receiving meals in each grade.
          </p>

          <div className="card shadow-sm rounded-4 p-4">
            <h4 className="fw-bold text-success mb-4">
              Add Daily Meal Record
            </h4>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Select Date
                </label>
                <input
                  type="date"
                  className="form-control"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Select Grade
                </label>
                <select
                  className="form-select"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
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

              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Number of Boys
                  </label>
                  <input
                    type="number"
                    min="0"
                    className="form-control"
                    placeholder="Enter boys count"
                    value={boys}
                    onChange={(e) => setBoys(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Number of Girls
                  </label>
                  <input
                    type="number"
                    min="0"
                    className="form-control"
                    placeholder="Enter girls count"
                    value={girls}
                    onChange={(e) => setGirls(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="alert alert-success rounded-3">
                <strong>Total Students Receiving Meals: {total}</strong>
              </div>

              <button
                type="submit"
                className="btn btn-success px-4"
              >
                Save Meal Record
              </button>

            </form>
          </div>

        </div>
      </div>
    </>
  );
}

export default MealRecords;
