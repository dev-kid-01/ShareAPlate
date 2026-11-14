import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { Modal, Button } from 'react-bootstrap';

function Footer() {
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  return (
    <footer style={{ backgroundColor: '#0B3B2B', color: '#E2E8F0', paddingTop: '60px', paddingBottom: '30px' }}>
      <div className="container" style={{ maxWidth: '1240px' }}>
        <div className="row g-4 mb-5">
          
          {/* Brand Info */}
          <div className="col-lg-4 col-md-6 mb-4 mb-lg-0">
            <Logo size={44} showTagline={true} inverted={true} linkTo="/" />
            <p style={{ color: '#94A3B8', marginTop: '18px', fontSize: '0.92rem', maxWidth: '320px', lineHeight: 1.7 }}>
              ShareAPlate is a modern non-profit food redistribution platform connecting restaurants, event hosts, and caring individuals with communities and NGOs in need.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  transition: 'all 0.2s'
                }}
                aria-label="Twitter"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  transition: 'all 0.2s'
                }}
                aria-label="Facebook"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  transition: 'all 0.2s'
                }}
                aria-label="Instagram"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  transition: 'all 0.2s'
                }}
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 col-6 mb-4 mb-lg-0">
            <h5 style={{ color: '#FFFFFF', fontSize: '1rem', fontWeight: 600, marginBottom: '20px' }}>
              Quick Links
            </h5>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li>
                <Link to="/" style={{ color: '#CBD5E1', fontSize: '0.9rem' }}>Home</Link>
              </li>
              <li>
                <a href="/#how-it-works" style={{ color: '#CBD5E1', fontSize: '0.9rem' }}>How It Works</a>
              </li>
              <li>
                <Link to="/about" style={{ color: '#CBD5E1', fontSize: '0.9rem' }}>About Us</Link>
              </li>
              <li>
                <Link to="/contributors" style={{ color: '#CBD5E1', fontSize: '0.9rem' }}>Contributors</Link>
              </li>
              <li>
                <Link to="/contact" style={{ color: '#CBD5E1', fontSize: '0.9rem' }}>Contact Support</Link>
              </li>
            </ul>
          </div>

          {/* Food Sharing */}
          <div className="col-lg-3 col-md-6 col-6 mb-4 mb-lg-0">
            <h5 style={{ color: '#FFFFFF', fontSize: '1rem', fontWeight: 600, marginBottom: '20px' }}>
              Food Sharing
            </h5>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li>
                <Link to="/donate" style={{ color: '#CBD5E1', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 600 }}>•</span> Donate Surplus Food
                </Link>
              </li>
              <li>
                <Link to="/reqforfood" style={{ color: '#CBD5E1', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--primary)', fontWeight: 600 }}>•</span> Request Available Food
                </Link>
              </li>
              <li>
                <Link to="/signup" style={{ color: '#CBD5E1', fontSize: '0.9rem' }}>Register as NGO Partner</Link>
              </li>
              <li>
                <a href="/#why-us" style={{ color: '#CBD5E1', fontSize: '0.9rem' }}>Safety & Guidelines</a>
              </li>
              <li>
                <Link to="/dashboard" style={{ color: '#CBD5E1', fontSize: '0.9rem' }}>Community Dashboard</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
            <h5 style={{ color: '#FFFFFF', fontSize: '1rem', fontWeight: 600, marginBottom: '20px' }}>
              Contact Us
            </h5>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.9rem', color: '#CBD5E1' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <i className="fas fa-map-marker-alt" style={{ color: 'var(--primary)', marginTop: '4px' }}></i>
                <span>National Food Redistribution Center, Sector 42, Community Hub</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <i className="fas fa-envelope" style={{ color: 'var(--primary)' }}></i>
                <span>contact@shareaplate.org</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <i className="fas fa-phone-alt" style={{ color: 'var(--primary)' }}></i>
                <span>+91 (800) 420-PLATE (Toll-Free)</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <i className="fas fa-clock" style={{ color: 'var(--accent)' }}></i>
                <span>24/7 Food Rescue Helpline</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            fontSize: '0.85rem',
            color: '#94A3B8'
          }}
        >
          <div>
            © {new Date().getFullYear()} <strong>ShareAPlate</strong>. All rights reserved. Share Food. Spread Hope. Reduce Waste.
          </div>
          <div style={{ display: 'flex', gap: '18px' }}>
            <button
              onClick={() => setShowPrivacy(true)}
              style={{ background: 'none', border: 'none', color: '#CBD5E1', padding: 0, cursor: 'pointer', fontSize: '0.85rem' }}
            >
              Privacy Policy
            </button>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>
            <button
              onClick={() => setShowTerms(true)}
              style={{ background: 'none', border: 'none', color: '#CBD5E1', padding: 0, cursor: 'pointer', fontSize: '0.85rem' }}
            >
              Terms & Conditions
            </button>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>
            <a href="#top" style={{ color: '#CBD5E1' }}>
              Back to top <i className="fas fa-arrow-up" style={{ marginLeft: '4px' }}></i>
            </a>
          </div>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      <Modal show={showPrivacy} onHide={() => setShowPrivacy(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title style={{ color: 'var(--secondary)', fontWeight: 700 }}>
            ShareAPlate Privacy Policy
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ maxHeight: '60vh', overflowY: 'auto', lineHeight: 1.7, color: 'var(--text-main)' }}>
          <h5>1. Commitment to Privacy</h5>
          <p>
            At ShareAPlate, we value trust, transparency, and personal data protection. We only collect essential information required to coordinate safe food donations between verified donors, recipients, and registered non-profit organizations.
          </p>
          <h5>2. Information Collected</h5>
          <p>
            User details such as name, contact email, phone number, and pickup addresses are securely stored and utilized solely for logistical coordination of food delivery or collection.
          </p>
          <h5>3. Data Security</h5>
          <p>
            All user credentials and sensitive transmissions are encrypted. We never sell or distribute your private information to third-party commercial entities.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="success" onClick={() => setShowPrivacy(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Terms & Conditions Modal */}
      <Modal show={showTerms} onHide={() => setShowTerms(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title style={{ color: 'var(--secondary)', fontWeight: 700 }}>
            ShareAPlate Terms & Conditions
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ maxHeight: '60vh', overflowY: 'auto', lineHeight: 1.7, color: 'var(--text-main)' }}>
          <h5>1. Food Safety & Hygiene Standards</h5>
          <p>
            Donors certify that all food offered through ShareAPlate has been stored, packaged, and handled under hygienic conditions. Perishable cooked meals must specify accurate preparation and expiration times.
          </p>
          <h5>2. Good Faith Community Use</h5>
          <p>
            ShareAPlate is a non-commercial humanitarian initiative. Meals donated through the platform may not be resold for monetary compensation.
          </p>
          <h5>3. Verification & Coordination</h5>
          <p>
            Recipients agree to respect designated pickup windows and confirm collection on the platform once received.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="success" onClick={() => setShowTerms(false)}>
            I Understand
          </Button>
        </Modal.Footer>
      </Modal>
    </footer>
  );
}

export default Footer;
