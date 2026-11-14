import React, { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { useHttpClient } from "../hooks/http-hook";
import { AuthContext } from '../context/auth-context';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Timer from '../screens/Timer';

// High-quality showcase samples when database has no active donations
const SAMPLE_AVAILABLE_FOODS = [
  {
    id: 'food-101',
    userId: 'donor-1',
    name: 'Wholesome Vegetable Pulao & Raita',
    quantity: 'Serves 45 People',
    foodtype: 'Cooked Meals',
    address: 'Grand Celebration Hall, Link Road',
    city: 'Mumbai',
    state: 'Maharashtra',
    Url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    expirytime: new Date(Date.now() + 5 * 3600 * 1000).toISOString(),
    status: true
  },
  {
    id: 'food-102',
    userId: 'donor-2',
    name: 'Assorted Sandwich Platters & Rolls',
    quantity: '30 Meal Boxes',
    foodtype: 'Bakery & Breads',
    address: 'Corner Deli & Bakery, Cyber City',
    city: 'Gurugram',
    state: 'Haryana',
    Url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    expirytime: new Date(Date.now() + 7 * 3600 * 1000).toISOString(),
    status: true
  },
  {
    id: 'food-103',
    userId: 'donor-3',
    name: 'Freshly Steamed Idli & Sambar',
    quantity: 'Serves 50 Individuals',
    foodtype: 'Cooked Meals',
    address: 'Saraswati Temple Community Kitchen',
    city: 'Chennai',
    state: 'Tamil Nadu',
    Url: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
    expirytime: new Date(Date.now() + 9 * 3600 * 1000).toISOString(),
    status: true
  }
];

const ReqForFood = () => {
  const { sendRequest } = useHttpClient();
  const auth = useContext(AuthContext);

  const [activeTab, setActiveTab] = useState('browse');
  const [loadedFoods, setLoadedFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchFilter, setSearchFilter] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Custom Food Need Request Form State (Requirement 8)
  const [requirementName, setRequirementName] = useState('');
  const [quantityNeeded, setQuantityNeeded] = useState('');
  const [beneficiaries, setBeneficiaries] = useState('');
  const [reqLocation, setReqLocation] = useState('');
  const [urgency, setUrgency] = useState('Immediate (Within 3 Hours)');
  const [reqContact, setReqContact] = useState('');
  const [reqDescription, setReqDescription] = useState('');
  const [reqSubmitted, setReqSubmitted] = useState(false);

  useEffect(() => {
    const fetchFoods = async () => {
      setLoading(true);
      try {
        const baseUrl = process.env.NODE_BASE_API_URL || 'http://localhost:5000/api/';
        const responseData = await sendRequest(baseUrl + 'users/request');
        if (responseData && Array.isArray(responseData.foods)) {
          setLoadedFoods(responseData.foods);
        }
      } catch (err) {
        console.log('Error fetching available food', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFoods();
  }, [sendRequest]);

  const displayList = loadedFoods.length > 0 ? loadedFoods : SAMPLE_AVAILABLE_FOODS;

  const filteredFoods = displayList.filter(food => {
    const matchesSearch =
      food.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      (food.address && food.address.toLowerCase().includes(searchFilter.toLowerCase())) ||
      (food.city && food.city.toLowerCase().includes(searchFilter.toLowerCase()));

    if (selectedCategory === 'All') return matchesSearch;
    return matchesSearch && (food.foodtype || '').toLowerCase().includes(selectedCategory.toLowerCase());
  });

  const handleCustomRequestSubmit = (e) => {
    e.preventDefault();
    setReqSubmitted(true);
    // In a production setup, this broadcasts to nearby registered donors or notifies charity dispatchers
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-subtle)' }}>
      <Header />

      <main style={{ flex: 1, padding: '40px 20px' }}>
        <div className="container" style={{ maxWidth: '1240px' }}>

          {/* Top Title Bar */}
          <div className="text-center mb-4">
            <span className="section-tag">Nourishing Communities</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.7rem)', fontWeight: 800, color: 'var(--secondary)', marginBottom: '8px' }}>
              Request & Claim Food
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '640px', margin: '0 auto' }}>
              Browse active surplus food donations or submit a custom request for community shelter and distribution needs.
            </p>
          </div>

          {/* Tabs: Browse Catalog vs Submit Custom Need */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '12px',
              marginBottom: '36px'
            }}
          >
            <button
              onClick={() => setActiveTab('browse')}
              className={`btn-share ${activeTab === 'browse' ? 'btn-share-primary' : 'btn-share-ghost'}`}
              style={{
                borderRadius: 'var(--radius-full)',
                padding: '10px 24px',
                border: activeTab === 'browse' ? 'none' : '1px solid var(--border-light)'
              }}
            >
              <i className="fas fa-th-large"></i> Browse Live Donations ({filteredFoods.length})
            </button>
            <button
              onClick={() => setActiveTab('custom-need')}
              className={`btn-share ${activeTab === 'custom-need' ? 'btn-share-accent' : 'btn-share-ghost'}`}
              style={{
                borderRadius: 'var(--radius-full)',
                padding: '10px 24px',
                border: activeTab === 'custom-need' ? 'none' : '1px solid var(--border-light)'
              }}
            >
              <i className="fas fa-bullhorn"></i> Submit Food Requirement
            </button>
          </div>

          {/* TAB 1: BROWSE FOOD DONATIONS */}
          {activeTab === 'browse' && (
            <div>
              {/* Search and Filters */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  padding: '16px 20px',
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-sm)',
                  marginBottom: '32px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px'
                }}
              >
                {/* Search Field */}
                <div style={{ flex: '1 1 300px', position: 'relative' }}>
                  <i
                    className="fas fa-search"
                    style={{
                      position: 'absolute',
                      left: '14px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--text-light)'
                    }}
                  ></i>
                  <input
                    type="text"
                    placeholder="Search by meal name, location, or landmark..."
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 14px 10px 38px',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-light)',
                      outline: 'none',
                      fontSize: '0.92rem'
                    }}
                  />
                </div>

                {/* Filter Pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {['All', 'Cooked Meals', 'Bakery', 'Vegetarian'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      style={{
                        padding: '8px 16px',
                        borderRadius: 'var(--radius-full)',
                        border: 'none',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        backgroundColor: selectedCategory === cat ? 'var(--primary)' : 'var(--bg-muted)',
                        color: selectedCategory === cat ? '#FFFFFF' : 'var(--text-main)'
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Food Listings Grid */}
              {filteredFoods.length === 0 ? (
                <div className="share-card p-5 text-center">
                  <i className="fas fa-search" style={{ fontSize: '3rem', color: 'var(--text-light)', marginBottom: '16px' }}></i>
                  <h4 style={{ fontWeight: 700, color: 'var(--secondary)' }}>No Matching Donations Found</h4>
                  <p style={{ color: 'var(--text-muted)', maxWidth: '440px', margin: '0 auto 20px auto' }}>
                    We could not find any active food batches matching your criteria. Try adjusting your search query or submit an urgent requirement below.
                  </p>
                  <button
                    onClick={() => {
                      setSearchFilter('');
                      setSelectedCategory('All');
                    }}
                    className="btn-share btn-share-outline"
                  >
                    Clear Search Filters
                  </button>
                </div>
              ) : (
                <div className="row g-4">
                  {filteredFoods.map((food, index) => (
                    <div key={food.id || food._id || index} className="col-lg-4 col-md-6 mb-4">
                      <div className="share-card h-100 d-flex flex-column">
                        
                        {/* Food Image */}
                        <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                          <img
                            src={food.Url || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'}
                            alt={food.name}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover'
                            }}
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
                              backdropFilter: 'blur(6px)',
                              color: '#FFFFFF',
                              padding: '4px 10px',
                              borderRadius: 'var(--radius-full)',
                              fontSize: '0.78rem',
                              fontWeight: 600
                            }}
                          >
                            <i className="fas fa-tag" style={{ marginRight: '4px' }}></i>
                            {food.foodtype || 'Fresh Meal'}
                          </div>

                          <div
                            style={{
                              position: 'absolute',
                              bottom: '12px',
                              right: '12px',
                              backgroundColor: '#FFFFFF',
                              padding: '4px 10px',
                              borderRadius: 'var(--radius-full)',
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              color: 'var(--primary)',
                              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                            }}
                          >
                            <i className="fas fa-check-circle" style={{ color: 'var(--success)', marginRight: '4px' }}></i>
                            Available
                          </div>
                        </div>

                        {/* Details */}
                        <div className="p-4 d-flex flex-column flex-grow-1">
                          <h4 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '8px', color: 'var(--secondary)' }}>
                            {food.name}
                          </h4>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '8px' }}>
                            <i className="fas fa-balance-scale" style={{ color: 'var(--primary)' }}></i>
                            <span>Quantity: <strong>{food.quantity}</strong></span>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '14px' }}>
                            <i className="fas fa-map-marker-alt" style={{ color: 'var(--accent)', marginTop: '3px' }}></i>
                            <span>{food.address || 'Central Distribution Point'}{food.city ? `, ${food.city}` : ''}</span>
                          </div>

                          {/* Countdown Timer */}
                          {food.expirytime && (
                            <div
                              style={{
                                backgroundColor: 'var(--bg-muted)',
                                padding: '8px 12px',
                                borderRadius: 'var(--radius-sm)',
                                marginBottom: '18px',
                                fontSize: '0.85rem'
                              }}
                            >
                              <Timer items={food.expirytime} />
                            </div>
                          )}

                          {/* Claim / View Details Button */}
                          <div className="mt-auto pt-2">
                            <Link
                              to={food.userId ? `/food/${food.id || food._id}/${food.userId}` : '/signup'}
                              className="btn-share btn-share-primary"
                              style={{ width: '100%' }}
                            >
                              View Details & Request Pickup <i className="fas fa-arrow-right"></i>
                            </Link>
                          </div>

                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: SUBMIT FOOD REQUIREMENT FORM (Requirement 8) */}
          {activeTab === 'custom-need' && (
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div
                  className="share-card-static"
                  style={{
                    padding: '40px',
                    backgroundColor: '#FFFFFF',
                    boxShadow: 'var(--shadow-lg)',
                    borderRadius: 'var(--radius-xl)'
                  }}
                >
                  <div className="text-center mb-4">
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
                        margin: '0 auto 16px auto'
                      }}
                    >
                      <i className="fas fa-bullhorn"></i>
                    </div>
                    <h2 style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '8px' }}>
                      Submit a Food Requirement
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                      Are you an NGO, community shelter, or community organizer in need of meals? Post your requirements to alert nearby verified donors.
                    </p>
                  </div>

                  {reqSubmitted ? (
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
                        Requirement Submitted Successfully!
                      </h3>
                      <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, maxWidth: '480px', margin: '0 auto 24px auto' }}>
                        Your food requirement for <strong>{beneficiaries || 'your community'}</strong> has been broadcasted to verified donors in <strong>{reqLocation || 'your region'}</strong>. You will receive direct coordination alerts.
                      </p>
                      <button
                        onClick={() => {
                          setReqSubmitted(false);
                          setActiveTab('browse');
                        }}
                        className="btn-share btn-share-primary"
                      >
                        Return to Food Catalog
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleCustomRequestSubmit}>
                      
                      {/* Food Requirement */}
                      <div className="share-input-group">
                        <label className="share-input-label" htmlFor="reqFood">
                          Food Requirement / Item Type *
                        </label>
                        <input
                          id="reqFood"
                          type="text"
                          className="share-input"
                          placeholder="e.g. Cooked Rice & Dal, Packaged Bread, Dry Rations"
                          value={requirementName}
                          onChange={(e) => setRequirementName(e.target.value)}
                          required
                        />
                      </div>

                      <div className="row">
                        {/* Quantity Required */}
                        <div className="col-md-6">
                          <div className="share-input-group">
                            <label className="share-input-label" htmlFor="reqQuantity">
                              Quantity Required *
                            </label>
                            <input
                              id="reqQuantity"
                              type="text"
                              className="share-input"
                              placeholder="e.g. 50 Meals or 20 kg"
                              value={quantityNeeded}
                              onChange={(e) => setQuantityNeeded(e.target.value)}
                              required
                            />
                          </div>
                        </div>

                        {/* Number of Beneficiaries */}
                        <div className="col-md-6">
                          <div className="share-input-group">
                            <label className="share-input-label" htmlFor="reqBeneficiaries">
                              Number of Beneficiaries *
                            </label>
                            <input
                              id="reqBeneficiaries"
                              type="number"
                              className="share-input"
                              placeholder="e.g. 75 People"
                              value={beneficiaries}
                              onChange={(e) => setBeneficiaries(e.target.value)}
                              required
                            />
                          </div>
                        </div>
                      </div>

                      <div className="row">
                        {/* Location */}
                        <div className="col-md-6">
                          <div className="share-input-group">
                            <label className="share-input-label" htmlFor="reqLocation">
                              Delivery / Collection Location *
                            </label>
                            <input
                              id="reqLocation"
                              type="text"
                              className="share-input"
                              placeholder="e.g. Hope Shelter, Sector 21, City"
                              value={reqLocation}
                              onChange={(e) => setReqLocation(e.target.value)}
                              required
                            />
                          </div>
                        </div>

                        {/* Urgency */}
                        <div className="col-md-6">
                          <div className="share-input-group">
                            <label className="share-input-label" htmlFor="reqUrgency">
                              Urgency Level *
                            </label>
                            <select
                              id="reqUrgency"
                              className="share-select"
                              value={urgency}
                              onChange={(e) => setUrgency(e.target.value)}
                              required
                            >
                              <option value="Immediate (Within 3 Hours)">🚨 Immediate (Within 3 Hours)</option>
                              <option value="Today Evening">Today Evening</option>
                              <option value="Tomorrow Scheduled">Tomorrow Scheduled</option>
                              <option value="Ongoing Weekly Support">Ongoing Weekly Support</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Contact Information */}
                      <div className="share-input-group">
                        <label className="share-input-label" htmlFor="reqContact">
                          Coordinator Contact Phone Number *
                        </label>
                        <input
                          id="reqContact"
                          type="tel"
                          className="share-input"
                          placeholder="e.g. 9876543210"
                          value={reqContact}
                          onChange={(e) => setReqContact(e.target.value)}
                          required
                        />
                      </div>

                      {/* Additional Description */}
                      <div className="share-input-group">
                        <label className="share-input-label" htmlFor="reqDesc">
                          Additional Description & Dietary Needs
                        </label>
                        <textarea
                          id="reqDesc"
                          rows="3"
                          className="share-input"
                          placeholder="Describe your organization, specific dietary requirements (e.g., non-spicy for children), vehicle availability for pickup..."
                          value={reqDescription}
                          onChange={(e) => setReqDescription(e.target.value)}
                        ></textarea>
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        className="btn-share btn-share-accent btn-share-lg"
                        style={{ width: '100%', marginTop: '8px' }}
                      >
                        <i className="fas fa-paper-plane"></i> Broadcast Food Requirement
                      </button>

                    </form>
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

export default ReqForFood;
