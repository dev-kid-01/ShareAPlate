import React, { useState, useContext } from "react";
import { Link, useHistory } from "react-router-dom";
import { AuthContext } from '../context/auth-context';
import { useHttpClient } from '../hooks/http-hook';
import Logo from '../components/Logo';
import Header from '../components/Header';
import Footer from '../components/Footer';

function Login() {
  const auth = useContext(AuthContext);
  const { sendRequest } = useHttpClient();
  const history = useHistory();

  const [email, setEmail] = useState(() => {
    return localStorage.getItem('shareaplate_remembered_email') || "";
  });
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(() => {
    return !!localStorage.getItem('shareaplate_remembered_email');
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    if (!password || password.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);

    if (rememberMe) {
      localStorage.setItem('shareaplate_remembered_email', email);
    } else {
      localStorage.removeItem('shareaplate_remembered_email');
    }

    try {
      const baseUrl = process.env.REACT_APP_NODE_BASE_API_URL || process.env.NODE_BASE_API_URL || 'http://localhost:5000/api/';
      const responseData = await sendRequest(
        baseUrl + 'users/login',
        'POST',
        JSON.stringify({
          email: email.trim().toLowerCase(),
          password
        }),
        {
          'Content-Type': 'application/json',
        }
      );

      setLoading(false);

      if (responseData && responseData.userId && responseData.token) {
        // Fetch full profile info so name & type are readily available
        let profileDetails = { email: responseData.email };
        try {
          const profileRes = await sendRequest(
            baseUrl + 'users/viewprofile',
            'POST',
            JSON.stringify({}),
            {
              'Content-Type': 'application/json',
              Authorization: 'Bearer ' + responseData.token
            }
          );
          if (profileRes && profileRes.name) {
            profileDetails = profileRes;
          }
        } catch (pErr) {
          console.log("Profile details fetched later", pErr);
        }

        auth.login(
          responseData.userId,
          responseData.token,
          null,
          profileDetails
        );

        history.push('/dashboard');
      } else {
        setErrorMsg(
          typeof responseData === 'string'
            ? responseData
            : (responseData && responseData.message) || "Invalid email or password. Please try again."
        );
      }
    } catch (err) {
      setLoading(false);
      setErrorMsg("Unable to connect to the authentication service. Please check your connection.");
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-subtle)' }}>
      <Header />

      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 20px' }}>
        <div
          className="share-card-static"
          style={{
            maxWidth: '460px',
            width: '100%',
            padding: '40px 36px',
            backgroundColor: '#FFFFFF',
            boxShadow: 'var(--shadow-xl)',
            borderRadius: 'var(--radius-xl)'
          }}
        >
          {/* Brand Logo & Header */}
          <div className="text-center mb-4">
            <Logo size={48} showTagline={false} linkTo="/" />
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '20px', marginBottom: '6px' }}>
              Welcome Back
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', margin: 0 }}>
              Sign in to manage donations, track requests, and spread hope.
            </p>
          </div>

          {/* Error Feedback Alert */}
          {errorMsg && (
            <div
              className="share-badge-danger animate-fade-in"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px 16px',
                borderRadius: 'var(--radius-md)',
                marginBottom: '20px',
                fontSize: '0.88rem',
                fontWeight: 500,
                textTransform: 'none'
              }}
            >
              <i className="fas fa-exclamation-circle" style={{ fontSize: '1.1rem' }}></i>
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            
            {/* Email Address */}
            <div className="share-input-group">
              <label className="share-input-label" htmlFor="loginEmail">
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <i
                  className="fas fa-envelope"
                  style={{
                    position: 'absolute',
                    left: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-light)',
                    fontSize: '0.95rem'
                  }}
                ></i>
                <input
                  id="loginEmail"
                  type="email"
                  className="share-input"
                  style={{ paddingLeft: '40px' }}
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="share-input-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <label className="share-input-label" htmlFor="loginPassword" style={{ margin: 0 }}>
                  Password
                </label>
                <Link to="/reset-password" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--primary)' }}>
                  Forgot password?
                </Link>
              </div>
              <div style={{ position: 'relative' }}>
                <i
                  className="fas fa-lock"
                  style={{
                    position: 'absolute',
                    left: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-light)',
                    fontSize: '0.95rem'
                  }}
                ></i>
                <input
                  id="loginPassword"
                  type={showPassword ? "text" : "password"}
                  className="share-input"
                  style={{ paddingLeft: '40px', paddingRight: '42px' }}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-light)',
                    cursor: 'pointer',
                    padding: '4px'
                  }}
                >
                  <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
              <input
                id="rememberMe"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ width: '16px', height: '16px', accentColor: 'var(--primary)', cursor: 'pointer' }}
              />
              <label htmlFor="rememberMe" style={{ fontSize: '0.88rem', color: 'var(--text-main)', cursor: 'pointer', margin: 0 }}>
                Remember my email on this device
              </label>
            </div>

            {/* Sign In Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn-share btn-share-primary"
              style={{ width: '100%', padding: '14px', fontSize: '1rem' }}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i> Signing In...
                </>
              ) : (
                <>
                  <i className="fas fa-sign-in-alt"></i> Sign In to ShareAPlate
                </>
              )}
            </button>

          </form>

          {/* Registration Link */}
          <div style={{ textAlign: 'center', marginTop: '28px', paddingTop: '20px', borderTop: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              New to ShareAPlate?{' '}
            </span>
            <Link to="/signup" style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '0.9rem' }}>
              Create an account
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Login;
