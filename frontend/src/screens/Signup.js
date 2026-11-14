import React, { useState, useContext } from "react";
import { Link, useHistory } from "react-router-dom";
import { AuthContext } from "../context/auth-context";
import { useHttpClient } from "../hooks/http-hook";
import Logo from "../components/Logo";
import Header from "../components/Header";
import Footer from "../components/Footer";

// Curated avatar options for instant profile creation
const DEFAULT_AVATARS = [
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80'
];

function Signup() {
  const auth = useContext(AuthContext);
  const { sendRequest } = useHttpClient();
  const history = useHistory();

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confPassword, setConfPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [mobile, setMobile] = useState("");
  const [accountType, setAccountType] = useState("Food Donor");
  const [gender, setGender] = useState("Prefer Not to Say");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(DEFAULT_AVATARS[0]);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // Compute live password strength
  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: '', color: '#E2E8F0', width: '0%' };
    let score = 0;
    if (pass.length >= 6) score++;
    if (pass.length >= 8) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[A-Z]/.test(pass) || /[^A-Za-z0-9]/.test(pass)) score++;

    if (score <= 1) return { score: 1, label: 'Weak (min 6 characters)', color: '#EF4444', width: '30%' };
    if (score === 2) return { score: 2, label: 'Fair (add numbers or uppercase)', color: '#F59E0B', width: '65%' };
    return { score: 3, label: 'Strong password', color: '#10B981', width: '100%' };
  };

  const strength = getPasswordStrength(password);
  const passwordsMatch = !confPassword || password === confPassword;
  const isPhoneValid = !mobile || mobile.replace(/\D/g, '').length >= 10;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!termsAccepted) {
      setErrorMsg("Please accept the Terms and Conditions to register.");
      return;
    }

    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confPassword) {
      setErrorMsg("Passwords do not match. Please re-enter.");
      return;
    }

    setLoading(true);

    try {
      const baseUrl = process.env.REACT_APP_NODE_BASE_API_URL || process.env.NODE_BASE_API_URL || 'http://localhost:5000/api/';
      const responseData = await sendRequest(
        baseUrl + 'users/signup',
        'POST',
        JSON.stringify({
          fullname: fullname.trim(),
          email: email.trim().toLowerCase(),
          password,
          mobile: parseInt(mobile.replace(/\D/g, ''), 10) || 9876543210,
          type: accountType,
          gender: gender || 'Other',
          address: address.trim() || 'Central Community Hub',
          city: city.trim() || 'Metro Area',
          state: state.trim() || 'State',
          Url: selectedAvatar
        }),
        {
          'Content-Type': 'application/json',
        }
      );

      setLoading(false);

      if (responseData && responseData.userId && responseData.token) {
        auth.login(
          responseData.userId,
          responseData.token,
          null,
          {
            name: fullname,
            email: email,
            type: accountType
          }
        );
        history.push('/dashboard');
      } else {
        setErrorMsg(
          typeof responseData === 'string'
            ? responseData
            : (responseData && responseData.message) || "Registration could not be completed. Please check your inputs."
        );
      }
    } catch (err) {
      setLoading(false);
      setErrorMsg("Network error during registration. Please ensure server is running.");
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-subtle)' }}>
      <Header />

      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 20px' }}>
        <div
          className="share-card-static"
          style={{
            maxWidth: '640px',
            width: '100%',
            padding: '40px 36px',
            backgroundColor: '#FFFFFF',
            boxShadow: 'var(--shadow-xl)',
            borderRadius: 'var(--radius-xl)'
          }}
        >
          {/* Header */}
          <div className="text-center mb-4">
            <Logo size={48} showTagline={false} linkTo="/" />
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '20px', marginBottom: '6px' }}>
              Create Your ShareAPlate Account
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', margin: 0 }}>
              Join our nationwide community network to rescue surplus food and feed those in need.
            </p>
          </div>

          {/* Error Banner */}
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

            {/* Account Type Selection (3 interactive role cards) */}
            <div style={{ marginBottom: '24px' }}>
              <label className="share-input-label">
                Select Your Role on ShareAPlate
              </label>
              <div className="row g-2">
                {[
                  { id: 'Food Donor', icon: 'fa-hand-holding-heart', label: 'Food Donor', desc: 'Restaurant / Caterer / Individual' },
                  { id: 'Food Recipient', icon: 'fa-utensils', label: 'Food Recipient', desc: 'Individual / Family in Need' },
                  { id: 'NGO', icon: 'fa-building', label: 'NGO / Charity', desc: 'Verified Shelter / Food Bank' }
                ].map((role) => (
                  <div key={role.id} className="col-4">
                    <button
                      type="button"
                      onClick={() => setAccountType(role.id)}
                      style={{
                        width: '100%',
                        padding: '12px 8px',
                        borderRadius: 'var(--radius-md)',
                        border: accountType === role.id ? '2px solid var(--primary)' : '1px solid var(--border-light)',
                        backgroundColor: accountType === role.id ? 'var(--primary-light)' : '#FFFFFF',
                        color: accountType === role.id ? 'var(--secondary)' : 'var(--text-muted)',
                        cursor: 'pointer',
                        textAlign: 'center',
                        transition: 'all 0.2s',
                        height: '100%'
                      }}
                    >
                      <i className={`fas ${role.icon}`} style={{ fontSize: '1.25rem', color: accountType === role.id ? 'var(--primary)' : 'var(--text-light)', marginBottom: '6px', display: 'block' }}></i>
                      <div style={{ fontWeight: 700, fontSize: '0.82rem', lineHeight: 1.2 }}>{role.label}</div>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Full Name & Phone Number */}
            <div className="row">
              <div className="col-md-6">
                <div className="share-input-group">
                  <label className="share-input-label" htmlFor="regName">
                    Full Name / Organization *
                  </label>
                  <input
                    id="regName"
                    type="text"
                    className="share-input"
                    placeholder="e.g. Aditi Sharma or Grand Banquet"
                    value={fullname}
                    onChange={(e) => setFullname(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="col-md-6">
                <div className="share-input-group">
                  <label className="share-input-label" htmlFor="regPhone">
                    Contact Phone Number *
                  </label>
                  <input
                    id="regPhone"
                    type="tel"
                    className={`share-input ${!isPhoneValid ? 'is-invalid' : ''}`}
                    placeholder="e.g. 9876543210"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    required
                  />
                  {!isPhoneValid && (
                    <div className="share-input-error-msg">
                      <i className="fas fa-exclamation-circle"></i> Enter a valid 10-digit phone number
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Email Address */}
            <div className="share-input-group">
              <label className="share-input-label" htmlFor="regEmail">
                Email Address *
              </label>
              <input
                id="regEmail"
                type="email"
                className="share-input"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password & Confirm Password */}
            <div className="row">
              <div className="col-md-6">
                <div className="share-input-group">
                  <label className="share-input-label" htmlFor="regPassword">
                    Password *
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      id="regPassword"
                      type={showPassword ? "text" : "password"}
                      className="share-input"
                      style={{ paddingRight: '40px' }}
                      placeholder="At least 6 characters"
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
                        cursor: 'pointer'
                      }}
                    >
                      <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                    </button>
                  </div>

                  {/* Password Strength Meter */}
                  {password && (
                    <div className="password-strength-container animate-fade-in">
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Security:</span>
                        <strong style={{ color: strength.color }}>{strength.label}</strong>
                      </div>
                      <div className="password-strength-track">
                        <div
                          className="password-strength-fill"
                          style={{ width: strength.width, backgroundColor: strength.color }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="col-md-6">
                <div className="share-input-group">
                  <label className="share-input-label" htmlFor="regConfPassword">
                    Confirm Password *
                  </label>
                  <input
                    id="regConfPassword"
                    type={showPassword ? "text" : "password"}
                    className={`share-input ${!passwordsMatch ? 'is-invalid' : ''}`}
                    placeholder="Repeat password"
                    value={confPassword}
                    onChange={(e) => setConfPassword(e.target.value)}
                    required
                  />
                  {!passwordsMatch && (
                    <div className="share-input-error-msg">
                      <i className="fas fa-exclamation-circle"></i> Passwords do not match
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Location (Address, City, State) */}
            <div className="share-input-group">
              <label className="share-input-label" htmlFor="regAddress">
                Street Address / Landmark *
              </label>
              <input
                id="regAddress"
                type="text"
                className="share-input"
                placeholder="e.g. 104 Peace Boulevard, Near Metro Station"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>

            <div className="row">
              <div className="col-md-6">
                <div className="share-input-group">
                  <label className="share-input-label" htmlFor="regCity">
                    City *
                  </label>
                  <input
                    id="regCity"
                    type="text"
                    className="share-input"
                    placeholder="e.g. Mumbai"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="col-md-6">
                <div className="share-input-group">
                  <label className="share-input-label" htmlFor="regState">
                    State *
                  </label>
                  <input
                    id="regState"
                    type="text"
                    className="share-input"
                    placeholder="e.g. Maharashtra"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Choose Profile Avatar */}
            <div style={{ marginBottom: '22px' }}>
              <label className="share-input-label">
                Choose Profile Avatar
              </label>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                {DEFAULT_AVATARS.map((url, idx) => (
                  <img
                    key={idx}
                    src={url}
                    alt={`Avatar option ${idx + 1}`}
                    onClick={() => setSelectedAvatar(url)}
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      cursor: 'pointer',
                      border: selectedAvatar === url ? '3px solid var(--primary)' : '2px solid transparent',
                      boxShadow: selectedAvatar === url ? '0 0 10px rgba(22, 134, 93, 0.35)' : 'none',
                      transition: 'all 0.2s ease',
                      objectFit: 'cover'
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Terms and Conditions Checkbox */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <input
                  id="termsCheckbox"
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  style={{ width: '18px', height: '18px', accentColor: 'var(--primary)', marginTop: '2px', cursor: 'pointer' }}
                  required
                />
                <label htmlFor="termsCheckbox" style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0, cursor: 'pointer' }}>
                  I agree to the <Link to="/" style={{ color: 'var(--primary)', fontWeight: 600 }}>Terms of Service</Link> and <Link to="/" style={{ color: 'var(--primary)', fontWeight: 600 }}>Food Safety Hygiene Guidelines</Link>.
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || !termsAccepted || !passwordsMatch}
              className="btn-share btn-share-primary"
              style={{ width: '100%', padding: '14px', fontSize: '1rem' }}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i> Creating Your Account...
                </>
              ) : (
                <>
                  <i className="fas fa-user-check"></i> Register Account
                </>
              )}
            </button>

          </form>

          {/* Link to Login */}
          <div style={{ textAlign: 'center', marginTop: '26px', paddingTop: '18px', borderTop: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Already have an account?{' '}
            </span>
            <Link to="/login" style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '0.9rem' }}>
              Sign In here
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Signup;
