import React from 'react';
import Header from './Header';
import Footer from './Footer';
import { Link } from 'react-router-dom';

const DisplayContributors = props => {
  const donData = (props.items && props.items.Don) || [];
  const recData = (props.items && props.items.Rec) || [];

  const fallbackDonors = [
    { don: { fullname: 'Grand Hyatt Catering Guild', city: 'Mumbai', Url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=300&q=80' }, count: 184 },
    { don: { fullname: 'Apex Corporate Food Services', city: 'Bengaluru', Url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=300&q=80' }, count: 142 },
    { don: { fullname: 'Shree Krishna Community Kitchen', city: 'Ahmedabad', Url: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=300&q=80' }, count: 96 }
  ];

  const fallbackRecipients = [
    { rec: { fullname: 'Hope for Children Shelter', city: 'Delhi', Url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=300&q=80' }, count: 215 },
    { rec: { fullname: 'Asha Community Meals Mission', city: 'Pune', Url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80' }, count: 178 },
    { rec: { fullname: 'Vishwa Seva Slum Kitchens', city: 'Kolkata', Url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80' }, count: 110 }
  ];

  const donors = donData.length > 0 ? donData : fallbackDonors;
  const recipients = recData.length > 0 ? recData : fallbackRecipients;

  const medalColors = ['#F59E0B', '#94A3B8', '#D97706']; // Gold, Silver, Bronze

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-subtle)' }}>
      <Header />

      <main style={{ flex: 1, padding: '50px 20px' }}>
        <div className="container" style={{ maxWidth: '1240px' }}>
          
          {/* Header Banner */}
          <div className="text-center mb-5">
            <span className="section-tag">Hall of Compassion</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: 'var(--secondary)', marginBottom: '10px' }}>
              Our Contributors & Partners
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '640px', margin: '0 auto' }}>
              Saluting the generous banquet halls, corporate cafeterias, individual donors, and NGO shelters dedicated to wiping out hunger.
            </p>
          </div>

          {/* Section 1: Top Donors */}
          <div style={{ marginBottom: '60px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem'
                }}
              >
                <i className="fas fa-hand-holding-heart"></i>
              </div>
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--secondary)', margin: 0 }}>
                  Top Food Rescue Donors
                </h3>
                <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  Ranked by total edible meal portions saved and shared
                </span>
              </div>
            </div>

            <div className="row g-4">
              {donors.map((item, index) => {
                const don = item.don || {};
                return (
                  <div key={index} className="col-lg-4 col-md-6 mb-4">
                    <div className="share-card p-4 text-center h-100 position-relative">
                      {/* Rank Medal Badge */}
                      <div
                        style={{
                          position: 'absolute',
                          top: '16px',
                          right: '16px',
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          backgroundColor: medalColors[index] || 'var(--primary)',
                          color: '#FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 800,
                          fontSize: '0.95rem',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                        }}
                      >
                        #{index + 1}
                      </div>

                      <img
                        src={don.Url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=240&q=80'}
                        alt={don.fullname || 'Donor'}
                        style={{
                          width: '90px',
                          height: '90px',
                          borderRadius: '50%',
                          objectFit: 'cover',
                          border: '4px solid var(--primary-light)',
                          margin: '0 auto 16px auto',
                          boxShadow: 'var(--shadow-sm)'
                        }}
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=240&q=80';
                        }}
                      />

                      <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--secondary)', marginBottom: '4px' }}>
                        {don.fullname || 'Generous Donor'}
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                        <i className="fas fa-map-marker-alt" style={{ marginRight: '4px', color: 'var(--accent)' }}></i>
                        {don.city || 'Regional Center'}
                      </p>

                      <div
                        style={{
                          backgroundColor: 'var(--bg-muted)',
                          padding: '12px',
                          borderRadius: 'var(--radius-md)',
                          marginBottom: '16px'
                        }}
                      >
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>Total Contribution</span>
                        <strong style={{ fontSize: '1.2rem', color: 'var(--primary)', fontWeight: 800 }}>
                          {item.count} Meals Shared
                        </strong>
                      </div>

                      <span className="share-badge share-badge-primary">
                        <i className="fas fa-certificate"></i> Verified Hunger Hero
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 2: Top Recipients & NGO Networks */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-light)',
                  color: 'var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem'
                }}
              >
                <i className="fas fa-building"></i>
              </div>
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--secondary)', margin: 0 }}>
                  Top NGO Partners & Shelters
                </h3>
                <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  Ranked by distribution fulfillment to community beneficiaries
                </span>
              </div>
            </div>

            <div className="row g-4">
              {recipients.map((item, index) => {
                const rec = item.rec || {};
                return (
                  <div key={index} className="col-lg-4 col-md-6 mb-4">
                    <div className="share-card p-4 text-center h-100 position-relative">
                      {/* Rank Medal Badge */}
                      <div
                        style={{
                          position: 'absolute',
                          top: '16px',
                          right: '16px',
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          backgroundColor: medalColors[index] || 'var(--accent)',
                          color: '#FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 800,
                          fontSize: '0.95rem',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                        }}
                      >
                        #{index + 1}
                      </div>

                      <img
                        src={rec.Url || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=240&q=80'}
                        alt={rec.fullname || 'NGO Partner'}
                        style={{
                          width: '90px',
                          height: '90px',
                          borderRadius: '50%',
                          objectFit: 'cover',
                          border: '4px solid var(--accent-light)',
                          margin: '0 auto 16px auto',
                          boxShadow: 'var(--shadow-sm)'
                        }}
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=240&q=80';
                        }}
                      />

                      <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--secondary)', marginBottom: '4px' }}>
                        {rec.fullname || 'Community NGO'}
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                        <i className="fas fa-map-marker-alt" style={{ marginRight: '4px', color: 'var(--primary)' }}></i>
                        {rec.city || 'Regional Center'}
                      </p>

                      <div
                        style={{
                          backgroundColor: 'var(--bg-muted)',
                          padding: '12px',
                          borderRadius: 'var(--radius-md)',
                          marginBottom: '16px'
                        }}
                      >
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>Total Distribution</span>
                        <strong style={{ fontSize: '1.2rem', color: 'var(--accent)', fontWeight: 800 }}>
                          {item.count} Batches Distributed
                        </strong>
                      </div>

                      <span className="share-badge share-badge-accent">
                        <i className="fas fa-shield-alt"></i> Certified Distribution Partner
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Join Call to Action */}
          <div
            className="share-card p-5 text-center mt-5"
            style={{
              background: 'linear-gradient(135deg, #10543D 0%, #16865D 100%)',
              color: '#FFFFFF'
            }}
          >
            <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '10px' }}>
              Want to Join Our Recognized Contributor Network?
            </h3>
            <p style={{ color: '#E2E8F0', maxWidth: '580px', margin: '0 auto 24px auto', lineHeight: 1.6 }}>
              Whether you are an event venue, hotel chain, restaurant, or non-profit volunteer group, your partnership makes zero hunger possible.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/donate" className="btn-share btn-share-accent btn-share-lg">
                <i className="fas fa-hand-holding-heart"></i> Start Donating Food
              </Link>
              <Link to="/signup" className="btn-share btn-share-outline-white btn-share-lg">
                <i className="fas fa-user-plus"></i> Register as NGO
              </Link>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DisplayContributors;
