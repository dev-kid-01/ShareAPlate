import React, { useEffect, useState, useContext } from 'react';
import { useParams, useHistory, Link } from 'react-router-dom';
import { AuthContext } from "../context/auth-context";
import { useHttpClient } from "../hooks/http-hook";
import Header from '../components/Header';
import Footer from '../components/Footer';
import Timer from '../screens/Timer';
import Moment from 'react-moment';
import moment from 'moment';

const ReqViewFood = () => {
  const auth = useContext(AuthContext);
  const { foodId, userId: donorId } = useParams();
  const history = useHistory();
  const { sendRequest } = useHttpClient();

  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // Claim Form State
  const [claimName, setClaimName] = useState(auth.userName || '');
  const [claimEmail, setClaimEmail] = useState(auth.userEmail || '');
  const [claimMobile, setClaimMobile] = useState('');
  const [claimAddress, setClaimAddress] = useState('');
  const [expTime, setExpTime] = useState(() => {
    return moment().add(2, 'hours').format('YYYY-MM-DDTHH:mm');
  });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const fetchFoodDetails = async () => {
      setLoading(true);
      try {
        const baseUrl = process.env.NODE_BASE_API_URL || 'http://localhost:5000/api/';
        const responseData = await sendRequest(
          baseUrl + 'users/viewfood',
          'POST',
          JSON.stringify({ foodId }),
          {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + auth.token
          }
        );
        if (responseData && (responseData.name || responseData.foodId)) {
          setFood(responseData);
        } else {
          // Fallback sample if viewed without database ID
          setFood({
            foodId,
            userId: donorId,
            name: 'Freshly Prepared Nutritious Meals',
            funcname: 'Community Donation',
            foodtype: 'Cooked Meals',
            quantity: 'Serves 40 People',
            quality: 5,
            description: 'Fresh, untouched surplus meals prepared in a certified clean kitchen.',
            cookedtime: moment().subtract(1, 'hours').toISOString(),
            expirytime: moment().add(6, 'hours').toISOString(),
            address: 'Central Community Hall, Main Street',
            city: 'Metro City',
            state: 'State',
            mobile: '9876543210',
            Url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
            status: true
          });
        }
      } catch (err) {
        console.log('Error fetching food details', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFoodDetails();
  }, [foodId, donorId, auth.token, sendRequest]);

  const isOwner = auth.userId && (auth.userId === donorId || (food && auth.userId === food.userId));

  const handleDeleteFood = async () => {
    if (!window.confirm("Are you sure you want to remove this food donation?")) return;
    try {
      const baseUrl = process.env.NODE_BASE_API_URL || 'http://localhost:5000/api/';
      await sendRequest(
        baseUrl + 'users/deletefood',
        'POST',
        JSON.stringify({ foodId }),
        {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + auth.token
        }
      );
      history.push('/userdonfood');
    } catch (err) {
      console.log('Error deleting food', err);
    }
  };

  const handleClaimSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!auth.isLoggedIn) {
      history.push('/login');
      return;
    }

    if (moment(expTime).isBefore(moment())) {
      setFormError('Expected arrival time cannot be in the past.');
      return;
    }

    if (food && food.expirytime && moment(expTime).isAfter(moment(food.expirytime))) {
      setFormError('Your pickup time exceeds the food safe expiry window.');
      return;
    }

    setSubmitting(true);
    const baseUrl = process.env.NODE_BASE_API_URL || 'http://localhost:5000/api/';

    try {
      const res = await sendRequest(
        baseUrl + 'users/acceptfood',
        'POST',
        JSON.stringify({
          donId: donorId || (food && food.userId),
          foodId,
          name: claimName,
          email: claimEmail,
          mobile: parseInt(claimMobile.replace(/\D/g, ''), 10) || 9876543210,
          address: claimAddress,
          exptime: expTime
        }),
        {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + auth.token
        }
      );

      setSubmitting(false);
      history.push('/userrecfood');
    } catch (err) {
      setSubmitting(false);
      setFormError('Unable to submit request. Please try again.');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-subtle)' }}>
      <Header />

      <main style={{ flex: 1, padding: '50px 20px' }}>
        <div className="container" style={{ maxWidth: '1140px' }}>
          
          {/* Breadcrumb Navigation */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
            <Link to="/" style={{ color: 'var(--primary)' }}>Home</Link>
            <span>/</span>
            <Link to="/reqforfood" style={{ color: 'var(--primary)' }}>Available Food</Link>
            <span>/</span>
            <span style={{ color: 'var(--secondary)', fontWeight: 600 }}>{food ? food.name : 'Food Details'}</span>
          </div>

          {!food ? (
            <div className="share-card p-5 text-center">
              <i className="fas fa-spinner fa-spin" style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '16px' }}></i>
              <h4>Loading Food Details...</h4>
            </div>
          ) : (
            <div className="row g-4">
              
              {/* Left Column: Image & Quick Badges */}
              <div className="col-lg-5 mb-4">
                <div className="share-card p-3">
                  <div style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', height: '320px' }}>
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
                        top: '14px',
                        left: '14px',
                        backgroundColor: 'rgba(16, 84, 61, 0.9)',
                        color: '#FFFFFF',
                        padding: '6px 14px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.82rem',
                        fontWeight: 600
                      }}
                    >
                      <i className="fas fa-tag" style={{ marginRight: '6px' }}></i>
                      {food.foodtype || 'Cooked Meals'}
                    </div>

                    <div
                      style={{
                        position: 'absolute',
                        bottom: '14px',
                        right: '14px',
                        backgroundColor: '#FFFFFF',
                        color: 'var(--primary)',
                        padding: '6px 14px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        boxShadow: 'var(--shadow-sm)'
                      }}
                    >
                      <i className="fas fa-check-circle" style={{ color: 'var(--success)', marginRight: '6px' }}></i>
                      Available for Pickup
                    </div>
                  </div>

                  {/* Expiry Countdown Banner */}
                  {food.expirytime && (
                    <div
                      style={{
                        marginTop: '16px',
                        padding: '14px 18px',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--bg-muted)',
                        border: '1px solid var(--border-light)'
                      }}
                    >
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '4px' }}>
                        Live Expiry Window
                      </div>
                      <Timer items={food.expirytime} />
                    </div>
                  )}

                  {/* Donor Contact Details */}
                  <div style={{ marginTop: '20px', padding: '16px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-light)' }}>
                    <div style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '0.95rem', marginBottom: '8px' }}>
                      <i className="fas fa-user-circle" style={{ color: 'var(--primary)', marginRight: '6px' }}></i>
                      Donor Information
                    </div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                      <div>Source: <strong>{food.funcname || 'Community Donor'}</strong></div>
                      <div>Contact: <strong>+91 {food.mobile || 'Provided upon claim'}</strong></div>
                      <div>Location: <strong>{food.address || 'Central Point'}{food.city ? `, ${food.city}` : ''}</strong></div>
                    </div>
                  </div>

                  {/* Owner Controls */}
                  {isOwner && (
                    <div style={{ marginTop: '20px' }}>
                      <button
                        onClick={handleDeleteFood}
                        className="btn-share"
                        style={{
                          width: '100%',
                          backgroundColor: 'var(--danger-bg)',
                          color: 'var(--danger)',
                          border: '1px solid var(--danger)'
                        }}
                      >
                        <i className="fas fa-trash-alt"></i> Delete This Donation Listing
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Information & Claim Form */}
              <div className="col-lg-7">
                <div className="share-card p-4 mb-4">
                  
                  {/* Food Title & Source */}
                  <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '8px' }}>
                    {food.name}
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '20px' }}>
                    Listed by {food.funcname || 'Verified Food Donor'} • Freshly Prepared Meal Batch
                  </p>

                  {/* Key Highlights */}
                  <div className="row g-3 mb-4">
                    <div className="col-sm-4">
                      <div style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--primary-light)' }}>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>Quantity</span>
                        <strong style={{ color: 'var(--secondary)', fontSize: '1rem' }}>{food.quantity}</strong>
                      </div>
                    </div>

                    <div className="col-sm-4">
                      <div style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--accent-light)' }}>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>Quality Rating</span>
                        <strong style={{ color: 'var(--accent)', fontSize: '1rem' }}>
                          {'⭐'.repeat(food.quality || 5)} ({food.quality || 5}/5)
                        </strong>
                      </div>
                    </div>

                    <div className="col-sm-4">
                      <div style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-muted)' }}>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>Cooked Time</span>
                        <strong style={{ color: 'var(--secondary)', fontSize: '0.95rem' }}>
                          {food.cookedtime ? <Moment format="hh:mm A">{food.cookedtime}</Moment> : 'Today'}
                        </strong>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div style={{ marginBottom: '24px' }}>
                    <h5 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--secondary)', marginBottom: '8px' }}>
                      Food Description & Packaging
                    </h5>
                    <p style={{ color: 'var(--text-main)', fontSize: '0.94rem', lineHeight: 1.7, margin: 0 }}>
                      {food.description || 'This surplus meal batch has been prepared hygienically in a clean kitchen with fresh ingredients. Suitable for immediate community distribution.'}
                    </p>
                  </div>

                  {/* Pickup Address */}
                  <div style={{ marginBottom: '24px', padding: '14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-muted)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--secondary)', marginBottom: '4px' }}>
                      <i className="fas fa-map-marked-alt" style={{ color: 'var(--primary)', marginRight: '6px' }}></i>
                      Pickup Address
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      {food.address}, {food.city}, {food.state}
                    </div>
                  </div>

                  {/* Claim Food Request Form */}
                  {!isOwner && (
                    <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '24px' }}>
                      <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--secondary)', marginBottom: '6px' }}>
                        <i className="fas fa-hand-holding-heart" style={{ color: 'var(--accent)', marginRight: '8px' }}></i>
                        Request & Schedule Pickup
                      </h4>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '18px' }}>
                        Enter your coordination details below to claim this meal batch for your shelter or community.
                      </p>

                      {formError && (
                        <div className="share-badge-danger mb-3 p-2" style={{ borderRadius: '6px', fontSize: '0.86rem' }}>
                          <i className="fas fa-exclamation-triangle"></i> {formError}
                        </div>
                      )}

                      <form onSubmit={handleClaimSubmit}>
                        <div className="row">
                          <div className="col-md-6">
                            <div className="share-input-group">
                              <label className="share-input-label" htmlFor="claimName">
                                Receiver / NGO Name *
                              </label>
                              <input
                                id="claimName"
                                type="text"
                                className="share-input"
                                placeholder="e.g. Hope Shelter Volunteer"
                                value={claimName}
                                onChange={(e) => setClaimName(e.target.value)}
                                required
                              />
                            </div>
                          </div>

                          <div className="col-md-6">
                            <div className="share-input-group">
                              <label className="share-input-label" htmlFor="claimMobile">
                                Coordinator Contact Phone *
                              </label>
                              <input
                                id="claimMobile"
                                type="tel"
                                className="share-input"
                                placeholder="e.g. 9876543210"
                                value={claimMobile}
                                onChange={(e) => setClaimMobile(e.target.value)}
                                required
                              />
                            </div>
                          </div>
                        </div>

                        <div className="row">
                          <div className="col-md-6">
                            <div className="share-input-group">
                              <label className="share-input-label" htmlFor="claimEmail">
                                Email Address *
                              </label>
                              <input
                                id="claimEmail"
                                type="email"
                                className="share-input"
                                placeholder="name@shelter.org"
                                value={claimEmail}
                                onChange={(e) => setClaimEmail(e.target.value)}
                                required
                              />
                            </div>
                          </div>

                          <div className="col-md-6">
                            <div className="share-input-group">
                              <label className="share-input-label" htmlFor="expTime">
                                Expected Arrival / Pickup Time *
                              </label>
                              <input
                                id="expTime"
                                type="datetime-local"
                                className="share-input"
                                value={expTime}
                                onChange={(e) => setExpTime(e.target.value)}
                                required
                              />
                            </div>
                          </div>
                        </div>

                        <div className="share-input-group">
                          <label className="share-input-label" htmlFor="claimAddress">
                            Receiver Delivery Address / Destination *
                          </label>
                          <input
                            id="claimAddress"
                            type="text"
                            className="share-input"
                            placeholder="e.g. Community Shelter Hub, Gate 3, Sector 15"
                            value={claimAddress}
                            onChange={(e) => setClaimAddress(e.target.value)}
                            required
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={submitting}
                          className="btn-share btn-share-accent btn-share-lg"
                          style={{ width: '100%', marginTop: '6px' }}
                        >
                          {submitting ? (
                            <>
                              <i className="fas fa-spinner fa-spin"></i> Confirming Request...
                            </>
                          ) : (
                            <>
                              <i className="fas fa-check-circle"></i> Confirm Food Request & Notify Donor
                            </>
                          )}
                        </button>
                      </form>
                    </div>
                  )}

                </div>
              </div>

            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ReqViewFood;
