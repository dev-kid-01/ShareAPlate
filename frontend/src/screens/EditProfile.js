import React, { useState, useContext, useEffect } from "react";
import { Link, useHistory } from "react-router-dom";
import { AuthContext } from '../context/auth-context';
import { useHttpClient } from '../hooks/http-hook';
import Header from '../components/Header';
import Footer from '../components/Footer';

function EditProfile() {
  const auth = useContext(AuthContext);
  const { sendRequest } = useHttpClient();
  const history = useHistory();

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [type, setType] = useState("Food Donor");
  const [gender, setGender] = useState("Male");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const fetchCurrentProfile = async () => {
      try {
        const baseUrl = process.env.NODE_BASE_API_URL || 'http://localhost:5000/api/';
        const responseData = await sendRequest(
          baseUrl + 'users/viewprofile',
          'POST',
          JSON.stringify({}),
          {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + auth.token
          }
        );
        if (responseData) {
          setFullname(responseData.name || "");
          setEmail(responseData.email || "");
          setMobile(responseData.mobile || "");
          setType(responseData.type || "Food Donor");
          setGender(responseData.gender || "Male");
          setAddress(responseData.address || "");
          setCity(responseData.city || "");
          setState(responseData.state || "");
          setUrl(responseData.Url || "");
        }
      } catch (err) {
        console.log("Error loading profile", err);
      }
    };

    if (auth.token) {
      fetchCurrentProfile();
    }
  }, [auth.token, sendRequest]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const baseUrl = process.env.NODE_BASE_API_URL || 'http://localhost:5000/api/';
      const responseData = await sendRequest(
        baseUrl + 'users/editprofile',
        'POST',
        JSON.stringify({
          fullname,
          email,
          mobile: parseInt(mobile.toString().replace(/\D/g, ''), 10) || 9876543210,
          type,
          gender,
          address,
          city,
          state,
          Url: url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'
        }),
        {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + auth.token
        }
      );

      setLoading(false);
      setSuccessMsg("Profile updated successfully!");
      setTimeout(() => {
        history.push('/dashboard');
      }, 1000);
    } catch (err) {
      setLoading(false);
      setErrorMsg("Failed to update profile. Please try again.");
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-subtle)' }}>
      <Header />

      <main style={{ flex: 1, padding: '50px 20px' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
            <Link to="/dashboard" style={{ color: 'var(--primary)' }}>Dashboard</Link>
            <span>/</span>
            <Link to="/viewprofile" style={{ color: 'var(--primary)' }}>Profile</Link>
            <span>/</span>
            <span style={{ color: 'var(--secondary)', fontWeight: 600 }}>Edit Profile</span>
          </div>

          <div
            className="share-card-static"
            style={{
              padding: '40px',
              backgroundColor: '#FFFFFF',
              boxShadow: 'var(--shadow-lg)',
              borderRadius: 'var(--radius-xl)'
            }}
          >
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '8px' }}>
              Edit Account Profile
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', marginBottom: '28px' }}>
              Update your contact information, location, or community role below.
            </p>

            {successMsg && (
              <div className="share-badge-success mb-3 p-2" style={{ borderRadius: '6px', fontSize: '0.88rem' }}>
                <i className="fas fa-check-circle"></i> {successMsg}
              </div>
            )}

            {errorMsg && (
              <div className="share-badge-danger mb-3 p-2" style={{ borderRadius: '6px', fontSize: '0.88rem' }}>
                <i className="fas fa-exclamation-circle"></i> {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6">
                  <div className="share-input-group">
                    <label className="share-input-label" htmlFor="editName">Full Name</label>
                    <input
                      id="editName"
                      type="text"
                      className="share-input"
                      value={fullname}
                      onChange={(e) => setFullname(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="share-input-group">
                    <label className="share-input-label" htmlFor="editEmail">Email Address</label>
                    <input
                      id="editEmail"
                      type="email"
                      className="share-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="share-input-group">
                    <label className="share-input-label" htmlFor="editPhone">Contact Number</label>
                    <input
                      id="editPhone"
                      type="tel"
                      className="share-input"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="share-input-group">
                    <label className="share-input-label" htmlFor="editRole">Platform Role</label>
                    <select
                      id="editRole"
                      className="share-select"
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                    >
                      <option value="Food Donor">Food Donor (Individual / Restaurant / Caterer)</option>
                      <option value="Food Recipient">Food Recipient (Individual / Family)</option>
                      <option value="NGO">NGO / Organization (Shelter / Food Bank)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="share-input-group">
                <label className="share-input-label" htmlFor="editAddress">Street Address</label>
                <input
                  id="editAddress"
                  type="text"
                  className="share-input"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="share-input-group">
                    <label className="share-input-label" htmlFor="editCity">City</label>
                    <input
                      id="editCity"
                      type="text"
                      className="share-input"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="share-input-group">
                    <label className="share-input-label" htmlFor="editState">State</label>
                    <input
                      id="editState"
                      type="text"
                      className="share-input"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="share-input-group">
                <label className="share-input-label" htmlFor="editUrl">Profile Photo URL</label>
                <input
                  id="editUrl"
                  type="url"
                  className="share-input"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-share btn-share-primary btn-share-lg"
                  style={{ flex: 1 }}
                >
                  {loading ? 'Saving Changes...' : 'Save Profile Changes'}
                </button>
                <Link to="/viewprofile" className="btn-share btn-share-ghost btn-share-lg">
                  Cancel
                </Link>
              </div>

            </form>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default EditProfile;
