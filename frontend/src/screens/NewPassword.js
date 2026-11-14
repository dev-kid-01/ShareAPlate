import React, { useState } from "react";
import { Link, useHistory, useParams } from "react-router-dom";
import Header from '../components/Header';
import Footer from '../components/Footer';
import Logo from '../components/Logo';
import { useHttpClient } from '../hooks/http-hook';

function NewPassword() {
  const { sendRequest } = useHttpClient();
  const history = useHistory();
  const { token } = useParams();

  const [password, setPassword] = useState("");
  const [confPassword, setConfPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const baseUrl = process.env.NODE_BASE_API_URL || 'http://localhost:5000/api/';
      const responseData = await sendRequest(
        baseUrl + 'users/new-password',
        'POST',
        JSON.stringify({
          password,
          token
        }),
        { 'Content-Type': 'application/json' }
      );

      setLoading(false);
      setMessage("Password updated successfully! Redirecting to sign in...");
      setTimeout(() => {
        history.push('/login');
      }, 1500);
    } catch (err) {
      setLoading(false);
      setErrorMsg("Failed to reset password. The link may have expired.");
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
              Set New Password
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', margin: 0 }}>
              Create a new secure password for your ShareAPlate account.
            </p>
          </div>

          {message && (
            <div className="share-badge-success mb-3 p-3" style={{ borderRadius: '8px', fontSize: '0.9rem' }}>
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
              <label className="share-input-label" htmlFor="newPass">New Password</label>
              <input
                id="newPass"
                type="password"
                className="share-input"
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="share-input-group">
              <label className="share-input-label" htmlFor="confPass">Confirm New Password</label>
              <input
                id="confPass"
                type="password"
                className="share-input"
                placeholder="Repeat new password"
                value={confPassword}
                onChange={(e) => setConfPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-share btn-share-primary"
              style={{ width: '100%', padding: '14px', fontSize: '1rem' }}
            >
              {loading ? 'Updating Password...' : 'Save New Password'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '24px', paddingTop: '18px', borderTop: '1px solid var(--border-light)' }}>
            <Link to="/login" style={{ fontWeight: 600, color: 'var(--primary)', fontSize: '0.9rem' }}>
              Back to Sign In
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default NewPassword;
