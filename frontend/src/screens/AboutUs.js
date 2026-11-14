import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

function AboutUs() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-subtle)' }}>
      <Header />

      <main style={{ flex: 1 }}>
        
        {/* Hero Banner */}
        <section
          style={{
            background: 'linear-gradient(rgba(11, 59, 43, 0.88), rgba(16, 84, 61, 0.92)), url("https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1920&q=80")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            color: '#FFFFFF',
            padding: '90px 20px',
            textAlign: 'center'
          }}
        >
          <div className="container" style={{ maxWidth: '840px' }}>
            <span
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.18)',
                color: '#A7F3D0',
                padding: '6px 16px',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.85rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                display: 'inline-block',
                marginBottom: '16px'
              }}
            >
              Our Mission & Story
            </span>
            <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', color: '#FFFFFF', fontWeight: 800, marginBottom: '16px', lineHeight: 1.15 }}>
              Share Food. Spread Hope. Reduce Waste.
            </h1>
            <p style={{ fontSize: '1.15rem', color: '#E2E8F0', lineHeight: 1.7, margin: '0 auto' }}>
              ShareAPlate is a community-driven technology initiative connecting surplus food from caterers, restaurants, and individuals with those who need it most.
            </p>
          </div>
        </section>

        {/* The Problem & Solution */}
        <section className="section-wrapper">
          <div className="container" style={{ maxWidth: '1140px' }}>
            <div className="row g-5 align-items-center">
              
              <div className="col-lg-6">
                <span className="section-tag">The Paradox We Solve</span>
                <h2 className="section-title">Hunger Amidst Abundance</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: 1.8 }}>
                  Every day, tons of untouched, wholesome food prepared at weddings, hotels, cafeterias, and homes is discarded due to minor overestimations. At the exact same time, millions of children, daily wage earners, and vulnerable families struggle for one decent meal.
                </p>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: 1.8 }}>
                  ShareAPlate was born to eliminate this inefficiency. We provide a real-time, transparent logistics bridge where surplus meals are matched with certified shelter homes and volunteers in minutes.
                </p>

                <div style={{ display: 'flex', gap: '16px', marginTop: '28px' }}>
                  <Link to="/donate" className="btn-share btn-share-accent">
                    <i className="fas fa-hand-holding-heart"></i> Donate Surplus Food
                  </Link>
                  <Link to="/reqforfood" className="btn-share btn-share-outline">
                    <i className="fas fa-search"></i> Browse Food Needs
                  </Link>
                </div>
              </div>

              <div className="col-lg-6">
                <div style={{ position: 'relative', borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-xl)' }}>
                  <img
                    src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1000&q=80"
                    alt="Community children nourished"
                    style={{ width: '100%', height: '420px', objectFit: 'cover' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: '24px',
                      background: 'linear-gradient(transparent, rgba(16, 84, 61, 0.95))',
                      color: '#FFFFFF'
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>Zero Landfill, 100% Hope</div>
                    <div style={{ fontSize: '0.85rem', color: '#E2E8F0' }}>Every meal shared saves over 2.5 kg of greenhouse emissions while feeding a hungry soul.</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="section-wrapper-muted">
          <div className="container" style={{ maxWidth: '1140px' }}>
            
            <div className="section-header">
              <span className="section-tag">What Drives Us</span>
              <h2 className="section-title">Our Guiding Values</h2>
              <p className="section-subtitle">
                At the heart of ShareAPlate is an unwavering commitment to human dignity, safety, and environmental stewardship.
              </p>
            </div>

            <div className="row g-4">
              
              <div className="col-md-4">
                <div className="share-card p-4 h-100 text-center">
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--primary-light)',
                      color: 'var(--primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.4rem',
                      margin: '0 auto 18px auto'
                    }}
                  >
                    <i className="fas fa-heart"></i>
                  </div>
                  <h4 style={{ fontWeight: 800, color: 'var(--secondary)', marginBottom: '10px' }}>Dignity First</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                    Every meal is shared respectfully. We treat food distribution as an act of community solidarity, not pity.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="share-card p-4 h-100 text-center">
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--accent-light)',
                      color: 'var(--accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.4rem',
                      margin: '0 auto 18px auto'
                    }}
                  >
                    <i className="fas fa-shield-alt"></i>
                  </div>
                  <h4 style={{ fontWeight: 800, color: 'var(--secondary)', marginBottom: '10px' }}>Food Safety & Hygiene</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                    All donors follow rigorous temperature, packaging, and expiry tracking standards to ensure complete meal safety.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="share-card p-4 h-100 text-center">
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--success-bg)',
                      color: 'var(--success)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.4rem',
                      margin: '0 auto 18px auto'
                    }}
                  >
                    <i className="fas fa-globe-americas"></i>
                  </div>
                  <h4 style={{ fontWeight: 800, color: 'var(--secondary)', marginBottom: '10px' }}>Zero Waste Planet</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                    Rotting food in landfills produces potent methane gas. Rescuing food protects our climate while sustaining life.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

export default AboutUs;
