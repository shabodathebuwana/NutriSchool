
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password.');
      return;
    }

    try {
      setLoading(true);

      const response = await API.post('/auth/login', {
        email: email.trim(),
        password,
      });

      if (response.data.success) {
        // Login successful - backend session is created
        navigate('/dashboard');
      } else {
        setError(response.data.message || 'Login failed.');
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to connect to the server. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-layout">

        {/* LEFT SIDE - HOME PAGE */}
        <div className="login-visual">

          <div className="login-photo-wrapper">

            <img
              src="/nutrischool-classroom.jpeg"
              alt="Students in a classroom"
              className="login-main-photo"
            />

            <div className="photo-overlay"></div>

            {/* FLOATING MESSAGE BOX */}
            <div className="photo-caption floating-hero-box">

              <span className="caption-label">
                <span className="caption-dot"></span>
                NOURISHING YOUNG MINDS
              </span>

              <h2>
                Healthy Meals.
                <br />
                <span>Brighter Futures.</span>
              </h2>

              <div className="hero-divider"></div>

              <p>
                Every nutritious meal is a step towards
                stronger, happier and healthier students.
              </p>

            </div>

          </div>

          <div className="visual-bottom-text">
            <p>Every healthy meal makes a difference.</p>
          </div>

        </div>

        {/* RIGHT SIDE - LOGIN */}
        <div className="login-content">

          <div className="login-card">

            <div className="login-brand">
              <span className="apple-brand-icon">🍎</span>
              <h1>NutriSchool</h1>
            </div>

            <p className="login-subtitle">
              School Meal Programme Management System
            </p>

            <div className="login-heading">

              <span className="welcome-tag">
                WELCOME BACK
              </span>

              <h2>Login to your account</h2>

              <p>
                Please enter your account details to continue.
              </p>

            </div>

            <form onSubmit={handleLogin}>

              {/* EMAIL */}
              <div className="login-field">

                <label>Email Address</label>

                <div className="login-input-wrapper">

                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loading}
                  />

                </div>

              </div>

              {/* PASSWORD */}
              <div className="login-field">

                <label>Password</label>

                <div className="login-input-wrapper">

                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={loading}
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={loading}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>

                </div>

              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <div
                  className="login-error"
                  role="alert"
                >
                  {error}
                </div>
              )}

              {/* LOGIN BUTTON */}
              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Login to NutriSchool'}
                {!loading && <span>→</span>}
              </button>

            </form>

            <div className="login-footer">
              <p>
                Promoting healthy meals for healthier students.
              </p>
            </div>

          </div>

          <p className="copyright">
            © 2026 NutriSchool. All rights reserved.
          </p>

        </div>

      </div>
    </div>
  );
}

export default Login;
