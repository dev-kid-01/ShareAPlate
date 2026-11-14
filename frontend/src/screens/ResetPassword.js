import React, { useState } from "react";
import { Link, useHistory } from "react-router-dom";
import Header from '../components/Header';
import Footer from '../components/Footer';
import Logo from '../components/Logo';
import { useHttpClient } from '../hooks/http-hook';

function ResetPassword() {
  const { sendRequest } = useHttpClient();
  const history = useHistory();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setMessage("");

    try {
      const baseUrl = process.env.NODE_BASE_API_URL || 'http://localhost:5000/api/';
      const responseData = await sendRequest(
        baseUrl + 'users/reset-password',
        'POST',
        JSON.stringify({ email: email.trim().toLowerCase() }),
        { 'Content-Type': 'application/json' }
      );

      setLoading(false);
      if (responseData && (responseData.message === "check your email" || responseData.message)) {
        setMessage("Password reset instructions have been sent to your email address.");
      } else {
        setErrorMsg("No registered account found with that email address.");
      }
    } catch (err) {
      setLoading(false);
      setErrorMsg("Unable to process request. Please check your network connection.");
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
          <div className="text-center mb-4">
            <Logo size={46} showTagline={false} linkTo="/" />
            <h2 style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '20px', marginBottom: '8px' }}>
              Reset Your Password
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', margin: 0 }}>
              Enter your registered email address and we will send you a secure link to reset your password.
            </p>
          </div>

          {message && (
            <div className="share-badge-success mb-3 p-3" style={{ borderRadius: '8px', fontSize: '0.9rem', lineHeight: 1.5 }}>
              <i className="fas fa-check-circle" style={{ marginRight: '6px' }}></i> {message}
            </div>
          )}

          {errorMsg && (
            <div className="share-badge-danger mb-3 p-3" style={{ borderRadius: '8px', fontSize: '0.9rem' }}>
              <i className="fas fa-exclamation-circle" style={{ marginRight: '6px' }}></i> {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="share-input-group">
              <label className="share-input-label" htmlFor="resetEmail">
                Email Address
              </label>
              <input
                id="resetEmail"
                type="email"
                className="share-input"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-share btn-share-primary"
              style={{ width: '100%', padding: '14px', fontSize: '1rem' }}
            >
              {loading ? 'Sending Instructions...' : 'Send Password Reset Link'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '24px', paddingTop: '18px', borderTop: '1px solid var(--border-light)' }}>
            <Link to="/login" style={{ fontWeight: 600, color: 'var(--primary)', fontSize: '0.9rem' }}>
              <i className="fas fa-arrow-left" style={{ marginRight: '6px' }}></i> Back to Sign In
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ResetPassword;
