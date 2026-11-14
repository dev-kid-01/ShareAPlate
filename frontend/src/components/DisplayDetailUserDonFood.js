import React, { useState, useContext } from 'react';
import { Modal } from 'react-bootstrap';
import { useHistory, Link } from "react-router-dom";
import { useHttpClient } from '../hooks/http-hook';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Moment from 'react-moment';
import { AuthContext } from "../context/auth-context";

const DisplayDetailUserDonFood = props => {
  const auth = useContext(AuthContext);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejmessage, setRejmessage] = useState("");
  const [loadingAction, setLoadingAction] = useState(false);

  const { sendRequest } = useHttpClient();
  const history = useHistory();

  const food = props.items.food || {};
  const donator = props.items.donator || {};
  const receiver = props.items.receiver || null;
  const recdetail = props.items.recdetail || null;

  const foodId = food._id || food.id || (recdetail && recdetail.foodId);

  const handleReject = async () => {
    setLoadingAction(true);
    try {
      const baseUrl = process.env.NODE_BASE_API_URL || 'http://localhost:5000/api/';
      await sendRequest(
        baseUrl + 'users/cancelledfood',
        'POST',
        JSON.stringify({
          foodId,
          rejmessage: rejmessage || 'Donation schedule conflict'
        }),
        {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + auth.token
        }
      );
      setLoadingAction(false);
      setShowRejectModal(false);
      history.push('/userdonfood');
    } catch (err) {
      setLoadingAction(false);
      console.log('Reject error', err);
    }
  };

  const handleAccept = async () => {
    setLoadingAction(true);
    try {
      const baseUrl = process.env.NODE_BASE_API_URL || 'http://localhost:5000/api/';
      await sendRequest(
        baseUrl + 'users/receivedfood',
        'POST',
        JSON.stringify({
          foodId
        }),
        {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + auth.token
        }
      );
      setLoadingAction(false);
      history.push('/userdonfood');
    } catch (err) {
      setLoadingAction(false);
      console.log('Accept error', err);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-subtle)' }}>
      <Header />

      <main style={{ flex: 1, padding: '50px 20px' }}>
        <div className="container" style={{ maxWidth: '1080px' }}>
          
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
            <Link to="/dashboard" style={{ color: 'var(--primary)' }}>Dashboard</Link>
            <span>/</span>
            <Link to="/userdonfood" style={{ color: 'var(--primary)' }}>My Donations</Link>
            <span>/</span>
            <span style={{ color: 'var(--secondary)', fontWeight: 600 }}>{food.name || 'Donation Details'}</span>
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
                  <div>Source: <strong>{food.funcname}</strong></div>
                  <div>Category: <strong>{food.foodtype}</strong></div>
                  <div>Quantity: <strong>{food.quantity}</strong></div>
                  <div>Quality: <strong>{'⭐'.repeat(food.quality || 5)}</strong></div>
                  <div>
                    Cooked: <strong>{food.cookedtime ? <Moment format="DD/MM hh:mm A">{food.cookedtime}</Moment> : 'N/A'}</strong>
                  </div>
                  <div>
                    Safe Until: <strong>{food.expirytime ? <Moment format="DD/MM hh:mm A">{food.expirytime}</Moment> : 'N/A'}</strong>
                  </div>
                  <div>Address: <strong>{food.address}, {food.city}</strong></div>
                </div>

                <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '6px' }}>Current Status:</div>
                  {food.status ? (
                    <span className="share-badge share-badge-primary">
                      <i className="fas fa-bullhorn"></i> Available (No Request Yet)
                    </span>
                  ) : food.received ? (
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

            {/* Right: Recipient Details & Action Controls */}
            <div className="col-lg-7">
              {food.status ? (
                <div className="share-card p-5 text-center">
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
                    <i className="fas fa-satellite-dish"></i>
                  </div>
                  <h4 style={{ fontWeight: 800, color: 'var(--secondary)' }}>Listing is Active & Live</h4>
                  <p style={{ color: 'var(--text-muted)', maxWidth: '420px', margin: '0 auto 20px auto', lineHeight: 1.6 }}>
                    This food batch is actively visible on the ShareAPlate catalog. As soon as a local shelter or recipient requests it, their contact and arrival time will appear here.
                  </p>
                  <Link to="/userdonfood" className="btn-share btn-share-outline">
                    Return to My Donations
                  </Link>
                </div>
              ) : food.received ? (
                <div className="share-card p-5 text-center">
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
                      margin: '0 auto 16px auto'
                    }}
                  >
                    <i className="fas fa-medal"></i>
                  </div>
                  <h3 style={{ fontWeight: 800, color: 'var(--secondary)', marginBottom: '8px' }}>
                    Congratulations! Good Deed Complete
                  </h3>
                  <p style={{ color: 'var(--text-muted)', maxWidth: '420px', margin: '0 auto 20px auto', lineHeight: 1.6 }}>
                    This food was successfully collected and confirmed. Thank you for being a hunger hero and reducing food waste.
                  </p>
                  <Link to="/donate" className="btn-share btn-share-primary">
                    <i className="fas fa-plus"></i> Donate More Food
                  </Link>
                </div>
              ) : (
                <div className="share-card p-4">
                  <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '14px' }}>
                    <i className="fas fa-user-check" style={{ color: 'var(--accent)', marginRight: '8px' }}></i>
                    Recipient Claim Details
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '20px' }}>
                    A recipient has requested this meal batch. Please verify the handover details below:
                  </p>

                  <div style={{ backgroundColor: 'var(--bg-muted)', padding: '20px', borderRadius: 'var(--radius-md)', marginBottom: '24px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.92rem' }}>
                      <div>Recipient Name: <strong>{(receiver && receiver.fullname) || (recdetail && recdetail.name) || 'Community Recipient'}</strong></div>
                      <div>Contact Phone: <strong>+91 {(receiver && receiver.mobile) || (recdetail && recdetail.mobile) || '9876543210'}</strong></div>
                      <div>Contact Email: <strong>{(receiver && receiver.email) || (recdetail && recdetail.email) || 'N/A'}</strong></div>
                      <div>Destination Address: <strong>{(recdetail && recdetail.address) || 'Shelter Hub'}</strong></div>
                      <div>
                        Expected Pickup Time: <strong>
                          {recdetail && recdetail.exptime ? <Moment format="DD/MM/YYYY hh:mm A">{recdetail.exptime}</Moment> : 'Scheduled Today'}
                        </strong>
                      </div>
                    </div>
                  </div>

                  {/* Donor Action Handover Buttons */}
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <button
                      onClick={handleAccept}
                      disabled={loadingAction}
                      className="btn-share btn-share-primary btn-share-lg"
                      style={{ flex: '1 1 200px' }}
                    >
                      <i className="fas fa-check-circle"></i> Confirm Food Picked Up
                    </button>
                    <button
                      onClick={() => setShowRejectModal(true)}
                      disabled={loadingAction}
                      className="btn-share"
                      style={{
                        flex: '1 1 140px',
                        backgroundColor: 'var(--danger-bg)',
                        color: 'var(--danger)',
                        border: '1px solid var(--danger)'
                      }}
                    >
                      <i className="fas fa-times-circle"></i> Cancel Request
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </main>

      {/* Reject Modal */}
      <Modal show={showRejectModal} onHide={() => setShowRejectModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title style={{ color: 'var(--secondary)', fontWeight: 700 }}>
            Cancel / Reject Pickup Request
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Please state the reason for rejecting this food claim. The recipient will be notified and the meal will be made available to other verified organizations.
          </p>
          <div className="share-input-group">
            <label className="share-input-label">Reason for Rejection</label>
            <textarea
              rows="3"
              className="share-input"
              placeholder="e.g. Recipient did not arrive within pickup window / food expired..."
              value={rejmessage}
              onChange={(e) => setRejmessage(e.target.value)}
            ></textarea>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn-share btn-share-ghost" onClick={() => setShowRejectModal(false)}>
            Close
          </button>
          <button className="btn-share" style={{ backgroundColor: 'var(--danger)', color: '#FFFFFF' }} onClick={handleReject}>
            Confirm Rejection
          </button>
        </Modal.Footer>
      </Modal>

      <Footer />
    </div>
  );
};

export default DisplayDetailUserDonFood;
