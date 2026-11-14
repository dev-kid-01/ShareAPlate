import React, { useState } from "react";
import Header from '../components/Header';
import Footer from '../components/Footer';

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [userType, setUserType] = useState("Food Donor");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-subtle)' }}>
      <Header />

      <main style={{ flex: 1, padding: '50px 20px' }}>
        <div className="container" style={{ maxWidth: '1100px' }}>
          
          <div className="text-center mb-5">
            <span className="section-tag">We Are Here to Help</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.7rem)', fontWeight: 800, color: 'var(--secondary)', marginBottom: '10px' }}>
              Contact ShareAPlate Support
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto' }}>
              Have questions about donating, onboarding your NGO, or need urgent assistance with food logistics? Reach out to our community coordinators.
            </p>
          </div>

          <div className="row g-4">
            
            {/* Left: Contact Info Cards */}
            <div className="col-lg-5 mb-4">
              <div className="share-card p-4 h-100">
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '20px' }}>
                  Community Support Channels
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--primary-light)',
                        color: 'var(--primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.1rem',
                        flexShrink: 0
                      }}
                    >
                      <i className="fas fa-map-marker-alt"></i>
                    </div>
                    <div>
                      <h5 style={{ fontWeight: 700, margin: '0 0 4px 0', fontSize: '1rem' }}>Headquarters</h5>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
                        ShareAPlate Foundation, Sector 42, Central Humanitarian Hub, India
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--accent-light)',
                        color: 'var(--accent)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.1rem',
                        flexShrink: 0
                      }}
                    >
                      <i className="fas fa-envelope"></i>
                    </div>
                    <div>
                      <h5 style={{ fontWeight: 700, margin: '0 0 4px 0', fontSize: '1rem' }}>Email Assistance</h5>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0 }}>
                        General: contact@shareaplate.org<br />
                        NGO Verification: partners@shareaplate.org
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--success-bg)',
                        color: 'var(--success)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.1rem',
                        flexShrink: 0
                      }}
                    >
                      <i className="fas fa-phone-alt"></i>
                    </div>
                    <div>
                      <h5 style={{ fontWeight: 700, margin: '0 0 4px 0', fontSize: '1rem' }}>Toll-Free Helpline</h5>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0 }}>
                        +91 (800) 420-PLATE (24x7 Urgent Support)
                      </p>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--border-light)' }}>
                  <span className="share-badge share-badge-primary">
                    <i className="fas fa-clock"></i> Response Window: Within 2 Hours
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="col-lg-7">
              <div
                className="share-card-static"
                style={{
                  padding: '40px',
                  backgroundColor: '#FFFFFF',
                  boxShadow: 'var(--shadow-lg)',
                  borderRadius: 'var(--radius-xl)'
                }}
              >
                {submitted ? (
                  <div className="text-center p-4">
                    <div
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--success-bg)',
                        color: 'var(--success)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2rem',
                        margin: '0 auto 20px auto'
                      }}
                    >
                      <i className="fas fa-check"></i>
                    </div>
                    <h3 style={{ fontWeight: 800, color: 'var(--secondary)', marginBottom: '10px' }}>
                      Message Sent Successfully!
                    </h3>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, maxWidth: '440px', margin: '0 auto 24px auto' }}>
                      Thank you, <strong>{name}</strong>. Our volunteer coordination team has received your inquiry and will reply to <strong>{email}</strong> shortly.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-share btn-share-primary"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '20px' }}>
                      Send Us a Message
                    </h3>

                    <div className="row">
                      <div className="col-md-6">
                        <div className="share-input-group">
                          <label className="share-input-label" htmlFor="contactName">Your Name</label>
                          <input
                            id="contactName"
                            type="text"
                            className="share-input"
                            placeholder="e.g. Ramesh Patel"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="share-input-group">
                          <label className="share-input-label" htmlFor="contactEmail">Email Address</label>
                          <input
                            id="contactEmail"
                            type="email"
                            className="share-input"
                            placeholder="name@domain.com"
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
                          <label className="share-input-label" htmlFor="contactRole">I am a</label>
                          <select
                            id="contactRole"
                            className="share-select"
                            value={userType}
                            onChange={(e) => setUserType(e.target.value)}
                          >
                            <option value="Food Donor">Food Donor (Restaurant / Banquet / Individual)</option>
                            <option value="Food Recipient">Food Recipient (Individual / Family)</option>
                            <option value="NGO Partner">NGO / Charity Representative</option>
                            <option value="Volunteer">Volunteer / Community Member</option>
                          </select>
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="share-input-group">
                          <label className="share-input-label" htmlFor="contactSubject">Subject</label>
                          <select
                            id="contactSubject"
                            className="share-select"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                          >
                            <option value="General Inquiry">General Inquiry</option>
                            <option value="Large Banquet Surplus Donation">Large Banquet Surplus Donation</option>
                            <option value="NGO Registration & Verification">NGO Registration & Verification</option>
                            <option value="Urgent Food Delivery Assistance">Urgent Food Delivery Assistance</option>
                            <option value="Technical Support">Technical Support</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="share-input-group">
                      <label className="share-input-label" htmlFor="contactMsg">Message / Details</label>
                      <textarea
                        id="contactMsg"
                        rows="4"
                        className="share-input"
                        placeholder="Write your message or inquiry here..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="btn-share btn-share-primary btn-share-lg"
                      style={{ width: '100%', marginTop: '8px' }}
                    >
                      <i className="fas fa-paper-plane"></i> Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Contact;
