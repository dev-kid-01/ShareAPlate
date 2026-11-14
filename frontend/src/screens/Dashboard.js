import React, { useEffect, useState, useContext } from 'react';
import { Link, useHistory } from 'react-router-dom';
import { AuthContext } from '../context/auth-context';
import { useHttpClient } from '../hooks/http-hook';
import Header from '../components/Header';
import Footer from '../components/Footer';

function Dashboard() {
  const auth = useContext(AuthContext);
  const history = useHistory();
  const { sendRequest } = useHttpClient();

  const [profile, setProfile] = useState(null);
  const [donatedFoods, setDonatedFoods] = useState([]);
  const [receivedFoods, setReceivedFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!auth.isLoggedIn && !localStorage.getItem('userData')) {
      history.push('/login');
      return;
    }

    const loadDashboardData = async () => {
      setLoading(true);
      const baseUrl = process.env.NODE_BASE_API_URL || 'http://localhost:5000/api/';

      try {
        // Fetch User Profile
        const profileRes = await sendRequest(
          baseUrl + 'users/viewprofile',
          'POST',
          JSON.stringify({}),
          {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + auth.token
          }
        );
        if (profileRes && profileRes.name) {
          setProfile(profileRes);
        }

        // Fetch Donated Foods
        const donRes = await sendRequest(
          baseUrl + 'users/viewdonatedfood',
          'POST',
          JSON.stringify({}),
          {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + auth.token
          }
        );
        if (donRes && Array.isArray(donRes.foods)) {
          setDonatedFoods(donRes.foods);
        }

        // Fetch Received Foods
        const recRes = await sendRequest(
          baseUrl + 'users/viewreceivedfood',
          'POST',
          JSON.stringify({}),
          {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + auth.token
          }
        );
        if (recRes && Array.isArray(recRes.foods)) {
          setReceivedFoods(recRes.foods);
        }
      } catch (err) {
        console.log("Dashboard data fetch error", err);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [auth.isLoggedIn, auth.token, history, sendRequest]);

  if (!auth.isLoggedIn && !localStorage.getItem('userData')) {
    return null;
  }

  const role = (profile && profile.type) || auth.userType || 'Food Donor';
  const name = (profile && profile.name) || auth.userName || 'Community Hero';

  const totalDonations = donatedFoods.length;
  const activeDonations = donatedFoods.filter(f => f.status).length;
  const totalReceived = receivedFoods.length;
  const completedPickups = donatedFoods.filter(f => f.received).length + receivedFoods.filter(f => f.received).length;
  const estimatedImpact = totalDonations * 35 + totalReceived * 25;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-subtle)' }}>
      <Header />

      <main style={{ flex: 1, padding: '40px 20px' }}>
        <div className="container" style={{ maxWidth: '1240px' }}>
          
          {/* Welcome Banner */}
          <div
            className="share-card-static"
            style={{
              padding: '32px 36px',
              borderRadius: 'var(--radius-xl)',
              background: 'linear-gradient(135deg, #10543D 0%, #16865D 100%)',
              color: '#FFFFFF',
              boxShadow: 'var(--shadow-lg)',
              marginBottom: '32px'
            }}
          >
            <div className="row align-items-center">
              <div className="col-lg-8 mb-3 mb-lg-0">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <span
                    className="share-badge"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                      color: '#FFFFFF',
                      fontSize: '0.8rem'
                    }}
                  >
                    <i className="fas fa-shield-alt" style={{ marginRight: '4px' }}></i>
                    {role} Dashboard
                  </span>
                  <span style={{ fontSize: '0.85rem', color: '#A7F3D0' }}>
                    • Verified Member
                  </span>
                </div>
                <h1 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', color: '#FFFFFF', fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>
                  Welcome back, {name}!
                </h1>
                <p style={{ color: '#E2E8F0', fontSize: '0.96rem', marginTop: '8px', marginBottom: 0, maxWidth: '600px' }}>
                  {role === 'Food Donor'
                    ? "Thank you for sharing your surplus meals. Every donation brings hope and saves edible food from landfills."
                    : role === 'NGO'
                    ? "Empowering your organization to rescue meals in bulk and feed vulnerable community members."
                    : "Connecting you with fresh, wholesome food shared by caring community donors."}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="col-lg-4 text-lg-right">
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-start', flexWrap: 'wrap' }}>
                  <Link to="/donate" className="btn-share btn-share-accent">
                    <i className="fas fa-plus-circle"></i> Donate Food
                  </Link>
                  <Link to="/reqforfood" className="btn-share btn-share-outline-white">
                    <i className="fas fa-search"></i> Browse Food
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="row g-4 mb-4">
            
            <div className="col-md-3 col-6">
              <div className="share-card p-3 h-100">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                    Total Donations
                  </span>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--primary-light)',
                      color: 'var(--primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.95rem'
                    }}
                  >
                    <i className="fas fa-hand-holding-heart"></i>
                  </div>
                </div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--secondary)' }}>
                  {totalDonations}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginTop: '4px' }}>
                  {activeDonations} active listings
                </div>
              </div>
            </div>

            <div className="col-md-3 col-6">
              <div className="share-card p-3 h-100">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                    Active Requests
                  </span>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--accent-light)',
                      color: 'var(--accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.95rem'
                    }}
                  >
                    <i className="fas fa-utensils"></i>
                  </div>
                </div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--secondary)' }}>
                  {totalReceived}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginTop: '4px' }}>
                  Awaiting or completed pickup
                </div>
              </div>
            </div>

            <div className="col-md-3 col-6">
              <div className="share-card p-3 h-100">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                    Completed Pickups
                  </span>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--success-bg)',
                      color: 'var(--success)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.95rem'
                    }}
                  >
                    <i className="fas fa-check-double"></i>
                  </div>
                </div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--secondary)' }}>
                  {completedPickups}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginTop: '4px' }}>
                  Successfully fulfilled
                </div>
              </div>
            </div>

            <div className="col-md-3 col-6">
              <div className="share-card p-3 h-100">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                    Impact Metric
                  </span>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--info-bg)',
                      color: 'var(--info)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.95rem'
                    }}
                  >
                    <i className="fas fa-seedling"></i>
                  </div>
                </div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--secondary)' }}>
                  {estimatedImpact > 0 ? `${estimatedImpact}+` : 'Level 1'}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginTop: '4px' }}>
                  Meals saved & distributed
                </div>
              </div>
            </div>

          </div>

          {/* Tab Navigation */}
          <div
            style={{
              display: 'flex',
              gap: '10px',
              borderBottom: '1px solid var(--border-light)',
              marginBottom: '28px',
              overflowX: 'auto'
            }}
          >
            {[
              { id: 'overview', icon: 'fa-th-large', label: 'Overview & Profile' },
              { id: 'donations', icon: 'fa-hand-holding-heart', label: `My Donations (${totalDonations})` },
              { id: 'requests', icon: 'fa-utensils', label: `My Requests (${totalReceived})` },
              { id: 'notifications', icon: 'fa-bell', label: 'Safety & Notifications' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '12px 18px',
                  background: 'none',
                  border: 'none',
                  borderBottom: activeTab === tab.id ? '3px solid var(--primary)' : '3px solid transparent',
                  color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-muted)',
                  fontWeight: activeTab === tab.id ? 700 : 500,
                  fontSize: '0.94rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s'
                }}
              >
                <i className={`fas ${tab.icon}`}></i> {tab.label}
              </button>
            ))}
          </div>

          {/* TAB CONTENT */}

          {/* 1. OVERVIEW & PROFILE */}
          {activeTab === 'overview' && (
            <div className="row g-4">
              
              {/* Profile Card */}
              <div className="col-lg-4 mb-4">
                <div className="share-card p-4">
                  <div className="text-center mb-3">
                    <img
                      src={(profile && profile.Url) || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'}
                      alt="Avatar"
                      style={{
                        width: '84px',
                        height: '84px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '3px solid var(--primary-light)',
                        boxShadow: 'var(--shadow-sm)'
                      }}
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80';
                      }}
                    />
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: '14px', marginBottom: '4px' }}>
                      {name}
                    </h3>
                    <span className="share-badge share-badge-primary">
                      {role}
                    </span>
                  </div>

                  <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Email:</span>
                      <strong style={{ color: 'var(--secondary)' }}>{(profile && profile.email) || auth.userEmail}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Contact:</span>
                      <strong style={{ color: 'var(--secondary)' }}>+91 {(profile && profile.mobile) || '9876543210'}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Location:</span>
                      <strong style={{ color: 'var(--secondary)' }}>
                        {(profile && profile.city) ? `${profile.city}, ${profile.state}` : 'National Network'}
                      </strong>
                    </div>
                  </div>

                  <div style={{ marginTop: '20px' }}>
                    <Link to="/editprofile" className="btn-share btn-share-outline btn-share-sm" style={{ width: '100%' }}>
                      <i className="fas fa-edit"></i> Edit Profile
                    </Link>
                  </div>
                </div>
              </div>

              {/* Role-Specific Guidance & Recent Activity */}
              <div className="col-lg-8 mb-4">
                <div className="share-card p-4 mb-4">
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '14px', color: 'var(--secondary)' }}>
                    <i className="fas fa-star" style={{ color: 'var(--accent)', marginRight: '8px' }}></i>
                    Personalized {role} Hub
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                    {role === 'Food Donor'
                      ? "As a donor, ensure food is listed with an accurate cooking time and expiration estimate. Maintain hygienic packaging, and confirm pickups when recipients arrive."
                      : role === 'NGO'
                      ? "As an NGO partner, your volunteers can browse multiple banquet listings and schedule timely vehicle collections for maximum distribution efficiency."
                      : "When requesting food, coordinate your pickup promptly within the allowed expiry window to ensure safe and warm consumption."}
                  </p>

                  <div className="row g-3 mt-2">
                    <div className="col-sm-6">
                      <div
                        style={{
                          backgroundColor: 'var(--bg-muted)',
                          padding: '14px 16px',
                          borderRadius: 'var(--radius-md)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px'
                        }}
                      >
                        <i className="fas fa-check-circle" style={{ color: 'var(--success)', fontSize: '1.3rem' }}></i>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Hygiene Verified</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>FSSAI safety compliance</div>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div
                        style={{
                          backgroundColor: 'var(--bg-muted)',
                          padding: '14px 16px',
                          borderRadius: 'var(--radius-md)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px'
                        }}
                      >
                        <i className="fas fa-clock" style={{ color: 'var(--accent)', fontSize: '1.3rem' }}></i>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Expiry Tracking</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Automated timer alerts</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Shortcuts */}
                <div className="share-card p-4">
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '16px', color: 'var(--secondary)' }}>
                    Quick Management Shortcuts
                  </h4>
                  <div className="row g-3">
                    <div className="col-md-4">
                      <Link to="/donate" style={{ textDecoration: 'none' }}>
                        <div
                          style={{
                            padding: '16px',
                            borderRadius: 'var(--radius-md)',
                            border: '1.5px dashed var(--primary)',
                            backgroundColor: 'var(--primary-light)',
                            textAlign: 'center',
                            transition: 'all 0.2s'
                          }}
                        >
                          <i className="fas fa-plus-circle" style={{ fontSize: '1.6rem', color: 'var(--primary)', marginBottom: '8px' }}></i>
                          <div style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '0.9rem' }}>Post Food</div>
                          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Donate surplus batch</div>
                        </div>
                      </Link>
                    </div>

                    <div className="col-md-4">
                      <Link to="/userdonfood" style={{ textDecoration: 'none' }}>
                        <div
                          style={{
                            padding: '16px',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border-light)',
                            backgroundColor: '#FFFFFF',
                            textAlign: 'center',
                            transition: 'all 0.2s'
                          }}
                        >
                          <i className="fas fa-box-open" style={{ fontSize: '1.6rem', color: 'var(--accent)', marginBottom: '8px' }}></i>
                          <div style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '0.9rem' }}>My Donations</div>
                          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{totalDonations} total meals</div>
                        </div>
                      </Link>
                    </div>

                    <div className="col-md-4">
                      <Link to="/userrecfood" style={{ textDecoration: 'none' }}>
                        <div
                          style={{
                            padding: '16px',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border-light)',
                            backgroundColor: '#FFFFFF',
                            textAlign: 'center',
                            transition: 'all 0.2s'
                          }}
                        >
                          <i className="fas fa-receipt" style={{ fontSize: '1.6rem', color: 'var(--info)', marginBottom: '8px' }}></i>
                          <div style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '0.9rem' }}>My Requests</div>
                          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{totalReceived} claimed meals</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* 2. MY DONATIONS TAB */}
          {activeTab === 'donations' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, margin: 0 }}>
                  Food Donations History
                </h3>
                <Link to="/donate" className="btn-share btn-share-primary btn-share-sm">
                  <i className="fas fa-plus"></i> New Donation
                </Link>
              </div>

              {donatedFoods.length === 0 ? (
                <div className="share-card p-5 text-center">
                  <i className="fas fa-cookie-bite" style={{ fontSize: '3rem', color: 'var(--text-light)', marginBottom: '16px' }}></i>
                  <h4 style={{ fontWeight: 700, color: 'var(--secondary)' }}>No Food Donations Yet</h4>
                  <p style={{ color: 'var(--text-muted)', maxWidth: '440px', margin: '0 auto 24px auto' }}>
                    You haven't posted any surplus food yet. Have leftover banquet dishes, packaged bakery items, or cooked meals?
                  </p>
                  <Link to="/donate" className="btn-share btn-share-accent">
                    <i className="fas fa-hand-holding-heart"></i> Make Your First Donation
                  </Link>
                </div>
              ) : (
                <div className="row g-4">
                  {donatedFoods.map((food, index) => (
                    <div key={food.id || food._id || index} className="col-lg-4 col-md-6 mb-4">
                      <div className="share-card h-100 p-3 d-flex flex-column">
                        <img
                          src={food.Url || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&q=80'}
                          alt={food.name}
                          style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '12px' }}
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&q=80';
                          }}
                        />
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                          <h5 style={{ fontWeight: 700, margin: 0, fontSize: '1.1rem' }}>{food.name}</h5>
                          {food.status ? (
                            <span className="share-badge share-badge-primary">Available</span>
                          ) : food.received ? (
                            <span className="share-badge share-badge-success">Collected</span>
                          ) : (
                            <span className="share-badge share-badge-accent">Requested</span>
                          )}
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                          Quantity: <strong>{food.quantity}</strong> • {food.city || 'Local'}
                        </p>
                        <div className="mt-auto">
                          <Link
                            to={`/detailuserdonfood/${food.id || food._id}/${food.userId || auth.userId}`}
                            className="btn-share btn-share-outline btn-share-sm"
                            style={{ width: '100%' }}
                          >
                            Manage Donation <i className="fas fa-chevron-right"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 3. MY REQUESTS TAB */}
          {activeTab === 'requests' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, margin: 0 }}>
                  Requested Food History
                </h3>
                <Link to="/reqforfood" className="btn-share btn-share-primary btn-share-sm">
                  <i className="fas fa-search"></i> Find More Food
                </Link>
              </div>

              {receivedFoods.length === 0 ? (
                <div className="share-card p-5 text-center">
                  <i className="fas fa-utensils" style={{ fontSize: '3rem', color: 'var(--text-light)', marginBottom: '16px' }}></i>
                  <h4 style={{ fontWeight: 700, color: 'var(--secondary)' }}>No Food Requests Yet</h4>
                  <p style={{ color: 'var(--text-muted)', maxWidth: '440px', margin: '0 auto 24px auto' }}>
                    You have not claimed any available food donations yet. Check our live food catalog to request fresh meals.
                  </p>
                  <Link to="/reqforfood" className="btn-share btn-share-primary">
                    <i className="fas fa-search"></i> Browse Live Donations
                  </Link>
                </div>
              ) : (
                <div className="row g-4">
                  {receivedFoods.map((food, index) => (
                    <div key={food.id || food._id || index} className="col-lg-4 col-md-6 mb-4">
                      <div className="share-card h-100 p-3 d-flex flex-column">
                        <img
                          src={food.Url || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&q=80'}
                          alt={food.name}
                          style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '12px' }}
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&q=80';
                          }}
                        />
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                          <h5 style={{ fontWeight: 700, margin: 0, fontSize: '1.1rem' }}>{food.name}</h5>
                          {food.received ? (
                            <span className="share-badge share-badge-success">Picked Up</span>
                          ) : (
                            <span className="share-badge share-badge-accent">Pickup Pending</span>
                          )}
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                          Pickup Address: {food.address || 'Address provided on claim'}
                        </p>
                        <div className="mt-auto">
                          <Link
                            to={`/detailuserrecfood/${food.id || food._id}/${food.userId}`}
                            className="btn-share btn-share-outline btn-share-sm"
                            style={{ width: '100%' }}
                          >
                            View Pickup Status <i className="fas fa-chevron-right"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 4. SAFETY & NOTIFICATIONS TAB */}
          {activeTab === 'notifications' && (
            <div className="share-card p-4">
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '20px', color: 'var(--secondary)' }}>
                Notifications & Safety Guidelines
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div
                  style={{
                    padding: '16px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--primary-light)',
                    borderLeft: '4px solid var(--primary)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px'
                  }}
                >
                  <i className="fas fa-shield-alt" style={{ color: 'var(--primary)', marginTop: '3px', fontSize: '1.2rem' }}></i>
                  <div>
                    <strong style={{ color: 'var(--secondary)', display: 'block', marginBottom: '4px' }}>
                      Food Safety Standard Reminder
                    </strong>
                    <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                      Always store cooked meals in temperature-controlled containers. Perishable items must be consumed before the displayed expiry window.
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    padding: '16px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--accent-light)',
                    borderLeft: '4px solid var(--accent)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px'
                  }}
                >
                  <i className="fas fa-bell" style={{ color: 'var(--accent)', marginTop: '3px', fontSize: '1.2rem' }}></i>
                  <div>
                    <strong style={{ color: 'var(--secondary)', display: 'block', marginBottom: '4px' }}>
                      Prompt Coordination Notice
                    </strong>
                    <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                      When a recipient claims your donation, please coordinate quickly via mobile or phone to arrange smooth handover.
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    padding: '16px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-muted)',
                    borderLeft: '4px solid var(--secondary)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px'
                  }}
                >
                  <i className="fas fa-award" style={{ color: 'var(--secondary)', marginTop: '3px', fontSize: '1.2rem' }}></i>
                  <div>
                    <strong style={{ color: 'var(--secondary)', display: 'block', marginBottom: '4px' }}>
                      ShareAPlate Contributor Recognition
                    </strong>
                    <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                      Every completed donation elevates your community recognition rank on our public Contributors Hall of Fame.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Dashboard;
