import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const ViewUser = props => {
  const user = props.items || {};

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-subtle)' }}>
      <Header />

      <main style={{ flex: 1, padding: '50px 20px' }}>
        <div className="container" style={{ maxWidth: '960px' }}>
          
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
            <Link to="/dashboard" style={{ color: 'var(--primary)' }}>Dashboard</Link>
            <span>/</span>
            <span style={{ color: 'var(--secondary)', fontWeight: 600 }}>User Profile</span>
          </div>

          <div className="share-card p-4 p-md-5">
            <div className="row g-4 align-items-center">
              
              {/* Profile Avatar & Primary Details */}
              <div className="col-md-4 text-center">
                <img
                  src={user.Url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=240&q=80'}
                  alt={user.name || 'User Avatar'}
                  style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '4px solid var(--primary-light)',
                    boxShadow: 'var(--shadow-md)',
                    marginBottom: '16px'
                  }}
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=240&q=80';
                  }}
                />
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '6px' }}>
                  {user.name}
                </h3>
                <span className="share-badge share-badge-primary" style={{ marginBottom: '18px' }}>
                  {user.type || 'Food Donor'}
                </span>

                <div>
                  <Link to="/editprofile" className="btn-share btn-share-outline btn-share-sm" style={{ width: '100%' }}>
                    <i className="fas fa-edit"></i> Edit Profile Information
                  </Link>
                </div>
              </div>

              {/* Profile Information List */}
              <div className="col-md-8">
                <div style={{ borderLeft: '1px solid var(--border-light)', paddingLeft: '24px' }}>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--secondary)', marginBottom: '18px' }}>
                    Account Details
                  </h4>

                  <div className="row g-3">
                    <div className="col-sm-6">
                      <div style={{ backgroundColor: 'var(--bg-muted)', padding: '12px 16px', borderRadius: 'var(--radius-md)' }}>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>Email Address</span>
                        <strong style={{ color: 'var(--secondary)', fontSize: '0.95rem' }}>{user.email}</strong>
                      </div>
                    </div>

                    <div className="col-sm-6">
                      <div style={{ backgroundColor: 'var(--bg-muted)', padding: '12px 16px', borderRadius: 'var(--radius-md)' }}>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>Phone Number</span>
                        <strong style={{ color: 'var(--secondary)', fontSize: '0.95rem' }}>+91 {user.mobile}</strong>
                      </div>
                    </div>

                    <div className="col-sm-6">
                      <div style={{ backgroundColor: 'var(--bg-muted)', padding: '12px 16px', borderRadius: 'var(--radius-md)' }}>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>Gender / Identity</span>
                        <strong style={{ color: 'var(--secondary)', fontSize: '0.95rem' }}>{user.gender || 'Not specified'}</strong>
                      </div>
                    </div>

                    <div className="col-sm-6">
                      <div style={{ backgroundColor: 'var(--bg-muted)', padding: '12px 16px', borderRadius: 'var(--radius-md)' }}>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>Platform Role</span>
                        <strong style={{ color: 'var(--secondary)', fontSize: '0.95rem' }}>{user.type || 'Food Donor'}</strong>
                      </div>
                    </div>

                    <div className="col-12">
                      <div style={{ backgroundColor: 'var(--bg-muted)', padding: '12px 16px', borderRadius: 'var(--radius-md)' }}>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>Full Address & City</span>
                        <strong style={{ color: 'var(--secondary)', fontSize: '0.95rem' }}>
                          {user.address}, {user.city}, {user.state}
                        </strong>
                      </div>
                    </div>
                  </div>

                  <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
                    <Link to="/dashboard" className="btn-share btn-share-primary btn-share-sm">
                      <i className="fas fa-th-large"></i> Go to Dashboard
                    </Link>
                    <Link to="/userdonfood" className="btn-share btn-share-ghost btn-share-sm">
                      <i className="fas fa-box"></i> View Donations
                    </Link>
                  </div>

                </div>
              </div>

            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ViewUser;
