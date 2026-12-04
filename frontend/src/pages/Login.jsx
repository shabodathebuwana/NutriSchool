
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert('Please enter your email and password.');
      return;
    }

    // Temporary login navigation for frontend testing
    navigate('/dashboard');
  };

  return (
    <div className="container-fluid min-vh-100">
      <div className="row min-vh-100">

        {/* Classroom image */}
        <div className="col-lg-7 p-0">
          <img
            src="/nutrischool-classroom.jpeg"
            alt="Children enjoying school meals"
            className="w-100 h-100"
            style={{
              objectFit: 'cover',
              minHeight: '400px'
            }}
          />
        </div>

        {/* Login form */}
        <div className="col-lg-5 d-flex align-items-center justify-content-center bg-light p-4">
          <div className="w-100" style={{ maxWidth: '400px' }}>

            <h1 className="text-success fw-bold text-center">
              🍎 NutriSchool
            </h1>

            <p className="text-secondary text-center mb-5">
              School Meal Programme Management System
            </p>

            <h3 className="fw-bold">Welcome Back!</h3>

            <p className="text-secondary mb-4">
              Please login to your account.
            </p>

            <form onSubmit={handleLogin}>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Email Address
                </label>

                <input
                  type="email"
                  className="form-control form-control-lg"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Password
                </label>

                <input
                  type="password"
                  className="form-control form-control-lg"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-success btn-lg w-100"
              >
                Login
              </button>

            </form>

            <p className="text-center text-secondary mt-4 small">
              © 2026 NutriSchool. All rights reserved.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;

