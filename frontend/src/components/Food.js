import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Timer from '../screens/Timer';

const Food = props => {
  if (!props.items || props.items.length === 0) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-subtle)' }}>
        <Header />
        <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 20px' }}>
          <div className="share-card p-5 text-center" style={{ maxWidth: '480px' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent-light)',
                color: 'var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.8rem',
                margin: '0 auto 16px auto'
              }}
            >
              <i className="fas fa-hand-holding-heart"></i>
            </div>
            <h3 style={{ fontWeight: 800, color: 'var(--secondary)', marginBottom: '10px' }}>
              Want to Donate Food?
            </h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '24px' }}>
              Your support matters. Contribute surplus meals to help us provide essential food support to children and families in need.
            </p>
            <Link to="/donate" className="btn-share btn-share-accent btn-share-lg">
              <i className="fas fa-plus-circle"></i> Donate Food Now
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
      <main style={{ flex: 1, padding: '40px 20px' }}>
        <div className="container" style={{ maxWidth: '1240px' }}>
          <div className="row g-4">
            {props.items.map((food, index) => (
              <div key={food.id || food._id || index} className="col-lg-4 col-md-6 mb-4">
                <div className="share-card h-100 d-flex flex-column">
                  <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                    <img
                      src={food.Url || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'}
                      alt={food.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80';
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        backgroundColor: 'rgba(16, 84, 61, 0.85)',
                        color: '#FFFFFF',
                        padding: '4px 10px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.78rem',
                        fontWeight: 600
                      }}
                    >
                      {food.foodtype || 'Fresh Meal'}
                    </div>
                  </div>

                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <h4 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '8px', color: 'var(--secondary)' }}>
                      {food.name}
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                      <i className="fas fa-balance-scale" style={{ color: 'var(--primary)', marginRight: '6px' }}></i>
                      Quantity: <strong>{food.quantity}</strong>
                    </p>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
                      <i className="fas fa-map-marker-alt" style={{ color: 'var(--accent)', marginRight: '6px' }}></i>
                      {food.address || 'Central Hub'}{food.city ? `, ${food.city}` : ''}
                    </p>

                    {food.expirytime && (
                      <div
                        style={{
                          backgroundColor: 'var(--bg-muted)',
                          padding: '6px 12px',
                          borderRadius: 'var(--radius-sm)',
                          marginBottom: '16px',
                          fontSize: '0.85rem'
                        }}
                      >
                        <Timer items={food.expirytime} />
                      </div>
                    )}

                    <div className="mt-auto pt-2">
                      <Link
                        to={`/food/${food.id || food._id}/${food.userId}`}
                        className="btn-share btn-share-primary"
                        style={{ width: '100%' }}
                      >
                        View Details & Request <i className="fas fa-arrow-right"></i>
                      </Link>
                    </div>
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

export default Food;
