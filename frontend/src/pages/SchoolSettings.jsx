
import { useState } from 'react';
import Navbar from '../components/Navbar';

function SchoolSettings() {
  const [school, setSchool] = useState({
    name: '',
    address: '',
    telephone: '',
    email: ''
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setSchool({
      ...school,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaved(true);
    alert('School details saved successfully!');
  };

  const handleEdit = () => {
    setSaved(false);
  };

  return (
    <>
      <Navbar />

      <div className="container-fluid nutri-background min-vh-100 p-4">
        <div className="container">

          <div className="mb-4">
            <h2 className="fw-bold text-success">
              School Settings
            </h2>
            <p className="text-secondary">
              Add and manage your school's information.
            </p>
          </div>

          <div className="card shadow-sm rounded-4 p-4">
            <div className="mb-4">
              <h5 className="fw-bold text-success">
                School Information
              </h5>
              <p className="text-secondary small mb-0">
                Enter the official details of your school.
              </p>
            </div>

            {saved && (
              <div className="alert alert-success">
                School details saved successfully!
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  School Name
                </label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter school name"
                  value={school.name}
                  onChange={handleChange}
                  disabled={saved}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  School Address
                </label>
                <textarea
                  name="address"
                  className="form-control"
                  rows="3"
                  placeholder="Enter school address"
                  value={school.address}
                  onChange={handleChange}
                  disabled={saved}
                  required
                />
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Telephone Number
                  </label>
                  <input
                    type="tel"
                    name="telephone"
                    className="form-control"
                    placeholder="Enter telephone number"
                    value={school.telephone}
                    onChange={handleChange}
                    disabled={saved}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter school email"
                    value={school.email}
                    onChange={handleChange}
                    disabled={saved}
                    required
                  />
                </div>
              </div>

              <div className="d-flex gap-2 mt-4">
                {!saved ? (
                  <button
                    type="submit"
                    className="btn btn-success px-4"
                  >
                    Save School Details
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-warning px-4"
                    onClick={handleEdit}
                  >
                    Edit Details
                  </button>
                )}
              </div>

            </form>
          </div>

        </div>
      </div>
    </>
  );
}

export default SchoolSettings;
