import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const DisplayUserRecFood = props => {
  const foods = (props.items && props.items.foods) || [];

  if (foods.length === 0) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-subtle)' }}>
        <Header />
        <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 20px' }}>
          <div className="share-card p-5 text-center" style={{ maxWidth: '500px' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary-light)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.8rem',
                margin: '0 auto 16px auto'
              }}
            >
              <i className="fas fa-utensils"></i>
            </div>
            <h3 style={{ fontWeight: 800, color: 'var(--secondary)', marginBottom: '10px' }}>
              No Food Requests Found
            </h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '24px' }}>
              You have not claimed any active food donations yet. Browse our live catalog to request fresh meals for your community shelter or family.
            </p>
            <Link to="/reqforfood" className="btn-share btn-share-primary btn-share-lg">
              <i className="fas fa-search"></i> Browse Available Food
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-subtle)' }}>
      <Header />
      <main style={{ flex: 1, padding: '50px 20px' }}>
        <div className="container" style={{ maxWidth: '1240px' }}>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', gap: '14px' }}>
            <div>
              <span className="section-tag">
                Recipient Activity
              </span>
              <h1 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, color: 'var(--secondary)', margin: '6px 0 0 0' }}>
                My Requested Food ({foods.length})
              </h1>
            </div>
            <Link to="/reqforfood" className="btn-share btn-share-primary">
              <i className="fas fa-search"></i> Claim Another Meal
            </Link>
          </div>

          <div className="row g-4">
            {foods.map((food, index) => (
              <div key={food.id || food._id || index} className="col-lg-4 col-md-6 mb-4">
                <div className="share-card h-100 d-flex flex-column p-3">
                  
                  {/* Food Image */}
                  <div style={{ position: 'relative', height: '200px', borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: '14px' }}>
                    <img
                      src={food.Url || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80'}
                      alt={food.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80';
                      }}
                    />
                    <div style={{ position: 'absolute', top: '10px', left: '10px' }}>
                      {food.received ? (
                        <span className="share-badge share-badge-success">
                          <i className="fas fa-check-double"></i> Collected
                        </span>
                      ) : (
                        <span className="share-badge share-badge-accent">
                          <i className="fas fa-clock"></i> Pickup Pending
                        </span>
                      )}
                    </div>
                  </div>

                  <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--secondary)', marginBottom: '8px' }}>
                    {food.name}
                  </h4>

                  <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    <i className="fas fa-balance-scale" style={{ color: 'var(--primary)', marginRight: '6px' }}></i>
                    Quantity: <strong>{food.quantity}</strong>
                  </div>

                  <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
                    <i className="fas fa-map-marker-alt" style={{ color: 'var(--accent)', marginRight: '6px' }}></i>
                    {food.address || 'Central Address'}{food.city ? `, ${food.city}` : ''}
                  </div>

                  <div className="mt-auto pt-2">
                    <Link
                      to={`/detailuserrecfood/${food.id || food._id}/${food.userId}`}
                      className="btn-share btn-share-outline btn-share-sm"
                      style={{ width: '100%' }}
                    >
                      View Pickup Status <i className="fas fa-arrow-right"></i>
                    </Link>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DisplayUserRecFood;
