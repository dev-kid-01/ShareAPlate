import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Moment from 'react-moment';

const DisplayDetailUserRecFood = props => {
  const food = (props.items && props.items.food) || {};
  const donator = (props.items && props.items.donator) || {};
  const recdetail = (props.items && props.items.recdetail) || {};

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-subtle)' }}>
      <Header />

      <main style={{ flex: 1, padding: '50px 20px' }}>
        <div className="container" style={{ maxWidth: '1080px' }}>
          
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
            <Link to="/dashboard" style={{ color: 'var(--primary)' }}>Dashboard</Link>
            <span>/</span>
            <Link to="/userrecfood" style={{ color: 'var(--primary)' }}>My Requests</Link>
            <span>/</span>
            <span style={{ color: 'var(--secondary)', fontWeight: 600 }}>{food.name || 'Request Status'}</span>
          </div>

          <div className="row g-4">
            
            {/* Left: Food Overview */}
            <div className="col-lg-5 mb-4">
              <div className="share-card p-4">
                <img
                  src={food.Url || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80'}
                  alt={food.name}
                  style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '16px' }}
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80';
                  }}
                />

                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '12px' }}>
                  {food.name}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  <div>Category: <strong>{food.foodtype || 'Cooked Meals'}</strong></div>
                  <div>Quantity: <strong>{food.quantity}</strong></div>
                  <div>Quality: <strong>{'⭐'.repeat(food.quality || 5)}</strong></div>
                  <div>
                    Cooked: <strong>{food.cookedtime ? <Moment format="DD/MM hh:mm A">{food.cookedtime}</Moment> : 'Today'}</strong>
                  </div>
                  <div>
                    Safe Until: <strong>{food.expirytime ? <Moment format="DD/MM hh:mm A">{food.expirytime}</Moment> : 'Today'}</strong>
                  </div>
                </div>

                <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '6px' }}>Status:</div>
                  {food.received ? (
                    <span className="share-badge share-badge-success">
                      <i className="fas fa-check-double"></i> Handover Complete & Verified
                    </span>
                  ) : (
                    <span className="share-badge share-badge-accent">
                      <i className="fas fa-clock"></i> Pickup Pending Handover
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Pickup Coordination & Donor Contact */}
            <div className="col-lg-7">
              <div className="share-card p-4">
                
                {food.received ? (
                  <div
                    style={{
                      padding: '20px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--success-bg)',
                      border: '1px solid rgba(16, 185, 129, 0.2)',
                      marginBottom: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px'
                    }}
                  >
                    <i className="fas fa-check-circle" style={{ color: 'var(--success)', fontSize: '2rem' }}></i>
                    <div>
                      <h5 style={{ fontWeight: 800, color: '#065F46', margin: 0 }}>Meal Collected Successfully</h5>
                      <span style={{ fontSize: '0.88rem', color: '#047857' }}>
                        The donor confirmed your pickup handover. Thank you for ensuring zero food waste.
                      </span>
                    </div>
                  </div>
                ) : (
                  <div
                    style={{
                      padding: '20px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--accent-light)',
                      border: '1px solid rgba(224, 109, 32, 0.2)',
                      marginBottom: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px'
                    }}
                  >
                    <i className="fas fa-truck-pickup" style={{ color: 'var(--accent)', fontSize: '2rem' }}></i>
                    <div>
                      <h5 style={{ fontWeight: 800, color: 'var(--secondary)', margin: 0 }}>Pickup in Progress</h5>
                      <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                        Please arrive at the donor's address at the scheduled time with food-grade vessels.
                      </span>
                    </div>
                  </div>
                )}

                <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '16px' }}>
                  <i className="fas fa-map-marker-alt" style={{ color: 'var(--primary)', marginRight: '8px' }}></i>
                  Donor Pickup Location
                </h4>

                <div style={{ backgroundColor: 'var(--bg-muted)', padding: '20px', borderRadius: 'var(--radius-md)', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.92rem' }}>
                    <div>Donor Name: <strong>{(donator && donator.fullname) || food.funcname || 'Community Donor'}</strong></div>
                    <div>Contact Phone: <strong>+91 {(donator && donator.mobile) || food.mobile || 'Provided upon request'}</strong></div>
                    <div>Pickup Address: <strong>{food.address}, {food.city}, {food.state}</strong></div>
                    <div>
                      Scheduled Arrival: <strong>
                        {recdetail && recdetail.exptime ? <Moment format="DD/MM/YYYY hh:mm A">{recdetail.exptime}</Moment> : 'Scheduled Today'}
                      </strong>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <Link to="/userrecfood" className="btn-share btn-share-outline">
                    Return to My Requests
                  </Link>
                  <Link to="/reqforfood" className="btn-share btn-share-primary">
                    Browse Other Donations
                  </Link>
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

export default DisplayDetailUserRecFood;
