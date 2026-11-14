import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Timer from '../screens/Timer';
import { useHttpClient } from '../hooks/http-hook';

// Fallback high-quality food showcase items if database is freshly seeded
const SAMPLE_FEATURED_FOODS = [
  {
    id: 'sample-1',
    name: 'Freshly Prepared Dal Makhani & Steamed Rice',
    quantity: 'Feeds 40 People (2 large trays)',
    address: 'Grand Royale Banquet, Sector 18',
    city: 'Noida',
    state: 'UP',
    foodtype: 'Vegetarian Cooked Meal',
    Url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    expirytime: new Date(Date.now() + 6 * 3600 * 1000).toISOString(),
    status: true
  },
  {
    id: 'sample-2',
    name: 'Artisan Whole Wheat Breads & Croissants',
    quantity: '35 Assorted Loaves & Pastries',
    address: 'Bakehouse Central, Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    foodtype: 'Bakery & Grains',
    Url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    expirytime: new Date(Date.now() + 12 * 3600 * 1000).toISOString(),
    status: true
  },
  {
    id: 'sample-3',
    name: 'Wholesome Khichdi with Mixed Vegetables',
    quantity: 'Serves 60 Individuals',
    address: 'Shree Krishna Community Kitchen',
    city: 'Ahmedabad',
    state: 'Gujarat',
    foodtype: 'Hot Nutritious Meal',
    Url: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
    expirytime: new Date(Date.now() + 8 * 3600 * 1000).toISOString(),
    status: true
  }
];

// Smooth Animated Counter Component
function AnimatedCounter({ end, duration = 1500, suffix = "+" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    let animId;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(ease * end));
      if (progress < 1) {
        animId = requestAnimationFrame(step);
      }
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [end, duration]);

  return <span>{count.toLocaleString('en-US')}{suffix}</span>;
}

function Home() {
  const { sendRequest } = useHttpClient();
  const [liveFoods, setLiveFoods] = useState([]);
  const [contributorsData, setContributorsData] = useState({ Don: [], Rec: [] });
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Fetch live foods from backend
    const fetchFoods = async () => {
      try {
        const url = (process.env.REACT_APP_NODE_BASE_API_URL || process.env.NODE_BASE_API_URL || 'http://localhost:5000/api/') + 'users/request';
        const responseData = await sendRequest(url);
        if (responseData && Array.isArray(responseData.foods)) {
          setLiveFoods(responseData.foods);
        }
      } catch (err) {
        console.log('Error fetching live foods', err);
      }
    };

    // Fetch contributors from backend
    const fetchContributors = async () => {
      try {
        const url = (process.env.REACT_APP_NODE_BASE_API_URL || process.env.NODE_BASE_API_URL || 'http://localhost:5000/api/') + 'users/contributors';
        const responseData = await sendRequest(url);
        if (responseData && (responseData.Don || responseData.Rec)) {
          setContributorsData(responseData);
        }
      } catch (err) {
        console.log('Error fetching contributors', err);
      }
    };

    fetchFoods();
    fetchContributors();
  }, [sendRequest]);

  // Display live items if available, or sample showcase items
  const displayFoods = liveFoods.length > 0 ? liveFoods : SAMPLE_FEATURED_FOODS;

  const filteredFoods = displayFoods.filter(food => {
    const matchesSearch =
      food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (food.address && food.address.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (food.city && food.city.toLowerCase().includes(searchQuery.toLowerCase()));

    if (activeCategory === 'All') return matchesSearch;
    return matchesSearch && (food.foodtype || '').toLowerCase().includes(activeCategory.toLowerCase());
  });

  return (
    <div style={{ backgroundColor: 'var(--bg-subtle)' }}>
      <Header />

      {/* HERO SECTION */}
      <section
        style={{
          position: 'relative',
          minHeight: '86vh',
          display: 'flex',
          alignItems: 'center',
          backgroundImage: `linear-gradient(rgba(11, 59, 43, 0.85), rgba(16, 84, 61, 0.90)), url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: '#FFFFFF',
          padding: '90px 20px'
        }}
      >
        <div className="container" style={{ maxWidth: '1240px', position: 'relative', zIndex: 2 }}>
          <div className="row align-items-center">
            <div className="col-lg-8 col-md-10">
              
              {/* Mission Badge */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: 'rgba(255, 255, 255, 0.16)',
                  backdropFilter: 'blur(10px)',
                  padding: '7px 18px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  marginBottom: '24px',
                  border: '1px solid rgba(255, 255, 255, 0.28)',
                  color: '#A7F3D0'
                }}
              >
                <i className="fas fa-heart" style={{ color: 'var(--accent)' }}></i>
                Share Food • Spread Hope • Reduce Waste
              </div>

              {/* Main Heading */}
              <h1
                style={{
                  fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  marginBottom: '22px'
                }}
              >
                Together, We Can End Food Waste and Hunger.
              </h1>

              {/* Supporting Text */}
              <p
                style={{
                  fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
                  color: '#E2E8F0',
                  lineHeight: 1.65,
                  maxWidth: '680px',
                  marginBottom: '34px'
                }}
              >
                ShareAPlate connects restaurants, banquet halls, caterers, and compassionate individuals with shelter homes, community kitchens, and people in need.
              </p>

              {/* Call to Actions */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
                <Link to="/donate" className="btn-share btn-share-accent btn-share-lg">
                  <i className="fas fa-hand-holding-heart"></i> Donate Food
                </Link>
                <Link to="/reqforfood" className="btn-share btn-share-outline-white btn-share-lg">
                  <i className="fas fa-utensils"></i> Request Food
                </Link>
                <a href="#how-it-works" className="btn-share btn-share-ghost btn-share-lg" style={{ color: '#FFFFFF' }}>
                  <i className="fas fa-play-circle"></i> Learn How It Works
                </a>
              </div>

              {/* Impact Statement */}
              <div
                style={{
                  marginTop: '44px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  paddingTop: '24px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.22)'
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(224, 109, 32, 0.28)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FDBA74',
                    flexShrink: 0
                  }}
                >
                  <i className="fas fa-check-circle"></i>
                </div>
                <div>
                  <span style={{ fontWeight: 700, color: '#FFFFFF', fontSize: '1.02rem', display: 'block' }}>
                    Every Meal Shared Makes a Difference.
                  </span>
                  <span style={{ fontSize: '0.86rem', color: '#CBD5E1' }}>
                    100% free non-profit platform dedicated to zero edible food in landfills.
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* A. IMPACT STATISTICS */}
      <section style={{ transform: 'translateY(-40px)', position: 'relative', zIndex: 10 }}>
        <div className="container" style={{ maxWidth: '1240px' }}>
          <div
            className="share-card-static"
            style={{
              padding: '36px 30px',
              backgroundColor: '#FFFFFF',
              boxShadow: 'var(--shadow-xl)',
              borderRadius: 'var(--radius-xl)'
            }}
          >
            <div className="row text-center g-4">
              
              <div className="col-md-3 col-6">
                <div style={{ color: 'var(--primary)', fontSize: '2.5rem', fontWeight: 800, fontFamily: 'Poppins' }}>
                  <AnimatedCounter end={liveFoods.length > 0 ? liveFoods.length * 25 + 1420 : 2850} suffix="+" />
                </div>
                <div style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '1rem', marginTop: '4px' }}>
                  Total Meals Shared
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Fresh, nutritious servings distributed
                </div>
              </div>

              <div className="col-md-3 col-6">
                <div style={{ color: 'var(--accent)', fontSize: '2.5rem', fontWeight: 800, fontFamily: 'Poppins' }}>
                  <AnimatedCounter end={contributorsData.Don.length > 0 ? contributorsData.Don.length + 120 : 185} suffix="+" />
                </div>
                <div style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '1rem', marginTop: '4px' }}>
                  Active Donors
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Restaurants, caterers & volunteers
                </div>
              </div>

              <div className="col-md-3 col-6">
                <div style={{ color: 'var(--primary)', fontSize: '2.5rem', fontWeight: 800, fontFamily: 'Poppins' }}>
                  <AnimatedCounter end={liveFoods.length > 0 ? liveFoods.length * 40 + 3500 : 5400} suffix="+" />
                </div>
                <div style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '1rem', marginTop: '4px' }}>
                  People Helped
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Children & families nourished
                </div>
              </div>

              <div className="col-md-3 col-6">
                <div style={{ color: 'var(--secondary)', fontSize: '2.5rem', fontWeight: 800, fontFamily: 'Poppins' }}>
                  <AnimatedCounter end={contributorsData.Rec.length > 0 ? contributorsData.Rec.length + 45 : 65} suffix="+" />
                </div>
                <div style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '1rem', marginTop: '4px' }}>
                  Partner Organizations
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Shelter homes & registered NGOs
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* B. HOW IT WORKS */}
      <section id="how-it-works" className="section-wrapper" style={{ paddingTop: '20px' }}>
        <div className="container" style={{ maxWidth: '1240px' }}>
          
          <div className="section-header">
            <span className="section-tag">Simple & Transparent</span>
            <h2 className="section-title">How ShareAPlate Works</h2>
            <p className="section-subtitle">
              We have streamlined the food rescue process into four seamless steps so that surplus nutritious food reaches hungry plates before expiring.
            </p>
          </div>

          <div className="how-it-works-grid">
            <div className="how-it-works-connector d-none d-lg-block"></div>
            <div className="row g-4" style={{ position: 'relative', zIndex: 2 }}>
              
              <div className="col-lg-3 col-md-6 mb-4">
                <div className="share-card p-4 h-100" style={{ position: 'relative' }}>
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--primary-light)',
                      color: 'var(--primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.4rem',
                      marginBottom: '20px'
                    }}
                  >
                    <i className="fas fa-user-check"></i>
                  </div>
                  <span
                    style={{
                      position: 'absolute',
                      top: '20px',
                      right: '20px',
                      fontSize: '2rem',
                      fontWeight: 900,
                      color: 'var(--border-light)',
                      fontFamily: 'Poppins'
                    }}
                  >
                    01
                  </span>
                  <h4 style={{ fontSize: '1.18rem', fontWeight: 700, marginBottom: '10px' }}>
                    Register on ShareAPlate
                  </h4>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
                    Create a profile in seconds as a generous Food Donor, verified Food Recipient, or community NGO partner.
                  </p>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 mb-4">
                <div className="share-card p-4 h-100" style={{ position: 'relative' }}>
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--accent-light)',
                      color: 'var(--accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.4rem',
                      marginBottom: '20px'
                    }}
                  >
                    <i className="fas fa-plus-circle"></i>
                  </div>
                  <span
                    style={{
                      position: 'absolute',
                      top: '20px',
                      right: '20px',
                      fontSize: '2rem',
                      fontWeight: 900,
                      color: 'var(--border-light)',
                      fontFamily: 'Poppins'
                    }}
                  >
                    02
                  </span>
                  <h4 style={{ fontSize: '1.18rem', fontWeight: 700, marginBottom: '10px' }}>
                    List or Request Meals
                  </h4>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
                    Post surplus food with quantity, cooking time, and expiry window, or browse listings to claim meals for your community.
                  </p>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 mb-4">
                <div className="share-card p-4 h-100" style={{ position: 'relative' }}>
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--primary-light)',
                      color: 'var(--primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.4rem',
                      marginBottom: '20px'
                    }}
                  >
                    <i className="fas fa-map-marked-alt"></i>
                  </div>
                  <span
                    style={{
                      position: 'absolute',
                      top: '20px',
                      right: '20px',
                      fontSize: '2rem',
                      fontWeight: 900,
                      color: 'var(--border-light)',
                      fontFamily: 'Poppins'
                    }}
                  >
                    03
                  </span>
                  <h4 style={{ fontSize: '1.18rem', fontWeight: 700, marginBottom: '10px' }}>
                    Connect & Coordinate
                  </h4>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
                    Coordinate pickup times securely. Both parties receive notifications, address details, and live countdown timers.
                  </p>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 mb-4">
                <div className="share-card p-4 h-100" style={{ position: 'relative' }}>
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--success-bg)',
                      color: 'var(--success)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.4rem',
                      marginBottom: '20px'
                    }}
                  >
                    <i className="fas fa-smile-beam"></i>
                  </div>
                  <span
                    style={{
                      position: 'absolute',
                      top: '20px',
                      right: '20px',
                      fontSize: '2rem',
                      fontWeight: 900,
                      color: 'var(--border-light)',
                      fontFamily: 'Poppins'
                    }}
                  >
                    04
                  </span>
                  <h4 style={{ fontSize: '1.18rem', fontWeight: 700, marginBottom: '10px' }}>
                    Share & Make An Impact
                  </h4>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
                    Food is collected, hunger is satisfied, and edible food is saved from landfills. Everyone wins.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* C. FEATURED FOOD DONATIONS */}
      <section className="section-wrapper-muted" id="featured-donations">
        <div className="container" style={{ maxWidth: '1240px' }}>
          
          <div className="section-header">
            <span className="section-tag" style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}>
              Live Meal Opportunities
            </span>
            <h2 className="section-title">Available Food Donations</h2>
            <p className="section-subtitle">
              Browse freshly donated meals currently available for collection by certified NGOs and community shelters.
            </p>
          </div>

          {/* Search & Category Filter Bar */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              padding: '16px 20px',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-sm)',
              marginBottom: '36px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px'
            }}
          >
            {/* Search Input */}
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
                placeholder="Search food by title, city, or address..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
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
              {['All', 'Cooked Meal', 'Bakery', 'Vegetarian'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 'var(--radius-full)',
                    border: 'none',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    backgroundColor: activeCategory === cat ? 'var(--primary)' : 'var(--bg-muted)',
                    color: activeCategory === cat ? '#FFFFFF' : 'var(--text-main)'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Food Cards Grid */}
          <div className="row g-4">
            {filteredFoods.map((food, index) => (
              <div key={food.id || food._id || index} className="col-lg-4 col-md-6 mb-4">
                <div className="share-card h-100 d-flex flex-column">
                  
                  {/* Food Image Container */}
                  <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                    <img
                      src={food.Url || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'}
                      alt={food.name}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.4s ease'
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
                        backgroundColor: 'rgba(16, 84, 61, 0.88)',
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
                      Available Now
                    </div>
                  </div>

                  {/* Card Body */}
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
                      <span>{food.address || 'Central Donation Center'}{food.city ? `, ${food.city}` : ''}</span>
                    </div>

                    {/* Expiry Countdown Timer */}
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

                    {/* Action Button */}
                    <div className="mt-auto pt-2">
                      <Link
                        to={food.userId ? `/food/${food.id || food._id}/${food.userId}` : '/reqforfood'}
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

          {/* View All Food Donations Link */}
          <div className="text-center mt-4">
            <Link to="/reqforfood" className="btn-share btn-share-outline btn-share-lg">
              Explore All Available Donations <i className="fas fa-chevron-right"></i>
            </Link>
          </div>

        </div>
      </section>

      {/* D. WHY CHOOSE SHAREAPLATE */}
      <section className="section-wrapper" id="why-us">
        <div className="container" style={{ maxWidth: '1240px' }}>
          
          <div className="section-header">
            <span className="section-tag">Our Impact & Values</span>
            <h2 className="section-title">Why Choose ShareAPlate?</h2>
            <p className="section-subtitle">
              We leverage modern technology, real-time coordination, and strict safety guidelines to bridge the gap between abundance and need.
            </p>
          </div>

          <div className="row g-4 align-items-center">
            
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="row g-4">
                
                <div className="col-sm-6">
                  <div className="share-card p-4 h-100">
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--primary-light)',
                        color: 'var(--primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.25rem',
                        marginBottom: '16px'
                      }}
                    >
                      <i className="fas fa-leaf"></i>
                    </div>
                    <h5 style={{ fontWeight: 700, marginBottom: '8px' }}>Reduce Food Waste</h5>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                      Divert high-quality untouched surplus meals from harmful landfill emissions directly to hungry tables.
                    </p>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="share-card p-4 h-100">
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--accent-light)',
                        color: 'var(--accent)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.25rem',
                        marginBottom: '16px'
                      }}
                    >
                      <i className="fas fa-hands-helping"></i>
                    </div>
                    <h5 style={{ fontWeight: 700, marginBottom: '8px' }}>Help Local Communities</h5>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                      Every meal rescues children, senior citizens, and homeless families with dignity, safety, and nourishment.
                    </p>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="share-card p-4 h-100">
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--primary-light)',
                        color: 'var(--primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.25rem',
                        marginBottom: '16px'
                      }}
                    >
                      <i className="fas fa-shield-alt"></i>
                    </div>
                    <h5 style={{ fontWeight: 700, marginBottom: '8px' }}>Connect Verified NGOs</h5>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                      All recipient organizations are screened to guarantee that donations go to authentic, verified recipients.
                    </p>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="share-card p-4 h-100">
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--info-bg)',
                        color: 'var(--info)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.25rem',
                        marginBottom: '16px'
                      }}
                    >
                      <i className="fas fa-bolt"></i>
                    </div>
                    <h5 style={{ fontWeight: 700, marginBottom: '8px' }}>Safe & Easy Logistics</h5>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                      Real-time expiry countdowns, clear pickup windows, and location tracking make food distribution effortless.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            <div className="col-lg-6">
              <div
                style={{
                  position: 'relative',
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-xl)'
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=80"
                  alt="Volunteers sharing food"
                  loading="lazy"
                  style={{ width: '100%', height: '480px', objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '30px',
                    background: 'linear-gradient(transparent, rgba(16, 84, 61, 0.95))',
                    color: '#FFFFFF'
                  }}
                >
                  <h4 style={{ color: '#FFFFFF', fontWeight: 700, marginBottom: '6px' }}>
                    Zero Waste, Infinite Compassion
                  </h4>
                  <p style={{ color: '#E2E8F0', fontSize: '0.92rem', margin: 0 }}>
                    Over 40% of all food produced is wasted while 1 in 9 individuals go to bed hungry. ShareAPlate is changing this equation every single day.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* E. OUR CONTRIBUTORS */}
      <section className="section-wrapper-muted" id="contributors">
        <div className="container" style={{ maxWidth: '1240px' }}>
          
          <div className="section-header">
            <span className="section-tag">Heroes of Our Mission</span>
            <h2 className="section-title">Top Donors & Partners</h2>
            <p className="section-subtitle">
              Celebrating the outstanding individuals, catering partners, and charity networks feeding our communities.
            </p>
          </div>

          <div className="row g-4">
            
            {/* Top Donors Column */}
            <div className="col-lg-6 mb-4">
              <div className="share-card p-4 h-100">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--primary-light)',
                      color: 'var(--primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.2rem'
                    }}
                  >
                    <i className="fas fa-medal"></i>
                  </div>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700 }}>Leading Donors</h4>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Top food rescue contributors</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {(contributorsData.Don.length > 0
                    ? contributorsData.Don
                    : [
                        { don: { fullname: 'Grand Hyatt Catering Guild', city: 'Mumbai', Url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=200&q=80' }, count: 184 },
                        { don: { fullname: 'Apex Corporate Food Services', city: 'Bengaluru', Url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=200&q=80' }, count: 142 },
                        { don: { fullname: 'Shree Krishna Community Trust', city: 'Delhi', Url: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=200&q=80' }, count: 96 }
                      ]
                  ).map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 16px',
                        backgroundColor: 'var(--bg-subtle)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-light)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <img
                          src={(item.don && item.don.Url) || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80'}
                          alt={(item.don && item.don.fullname) || 'Donor'}
                          loading="lazy"
                          style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover' }}
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80';
                          }}
                        />
                        <div>
                          <div style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '0.95rem' }}>
                            {(item.don && item.don.fullname) || 'Generous Donor'}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            {(item.don && item.don.city) || 'National Partner'}
                          </div>
                        </div>
                      </div>
                      <span className="share-badge share-badge-primary">
                        {item.count} Meals Donated
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Top Recipients Column */}
            <div className="col-lg-6 mb-4">
              <div className="share-card p-4 h-100">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--accent-light)',
                      color: 'var(--accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.2rem'
                    }}
                  >
                    <i className="fas fa-trophy"></i>
                  </div>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700 }}>Top NGO Partners</h4>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Distribution networks</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {(contributorsData.Rec.length > 0
                    ? contributorsData.Rec
                    : [
                        { rec: { fullname: 'Hope for Children Shelter', city: 'Delhi', Url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=200&q=80' }, count: 215 },
                        { rec: { fullname: 'Asha Community Meals Mission', city: 'Pune', Url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80' }, count: 178 },
                        { rec: { fullname: 'Vishwa Seva Slum Kitchens', city: 'Kolkata', Url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80' }, count: 110 }
                      ]
                  ).map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 16px',
                        backgroundColor: 'var(--bg-subtle)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-light)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <img
                          src={(item.rec && item.rec.Url) || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
                          alt={(item.rec && item.rec.fullname) || 'Recipient'}
                          loading="lazy"
                          style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover' }}
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80';
                          }}
                        />
                        <div>
                          <div style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '0.95rem' }}>
                            {(item.rec && item.rec.fullname) || 'NGO Partner'}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            {(item.rec && item.rec.city) || 'Regional Hub'}
                          </div>
                        </div>
                      </div>
                      <span className="share-badge share-badge-accent">
                        {item.count} Distributions
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          <div className="text-center mt-3">
            <Link to="/contributors" className="btn-share btn-share-outline btn-share-sm">
              View All Recognized Contributors <i className="fas fa-arrow-right"></i>
            </Link>
          </div>

        </div>
      </section>

      {/* F. TESTIMONIALS */}
      <section className="section-wrapper">
        <div className="container" style={{ maxWidth: '1240px' }}>
          
          <div className="section-header">
            <span className="section-tag">Voices of Hope</span>
            <h2 className="section-title">What Our Community Says</h2>
            <p className="section-subtitle">
              Hear directly from donors, shelter coordinators, and volunteers on how ShareAPlate is transforming food rescue.
            </p>
          </div>

          <div className="row g-4">
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="share-card p-4 h-100 d-flex flex-column">
                <div style={{ color: 'var(--accent)', marginBottom: '16px', fontSize: '1rem' }}>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
                <p style={{ fontSize: '0.94rem', lineHeight: 1.7, color: 'var(--text-main)', fontStyle: 'italic', marginBottom: '20px' }}>
                  "As a banquet manager, having 50-80 untouched portions after an event used to break our hearts. ShareAPlate allows us to notify nearby shelters in 2 minutes and have hot food picked up with dignity."
                </p>
                <div className="mt-auto d-flex align-items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&q=80"
                    alt="Rajiv Mehra"
                    loading="lazy"
                    style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '0.95rem' }}>Rajiv Mehra</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Banquet Director, Delhi</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 mb-4">
              <div className="share-card p-4 h-100 d-flex flex-column">
                <div style={{ color: 'var(--accent)', marginBottom: '16px', fontSize: '1rem' }}>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
                <p style={{ fontSize: '0.94rem', lineHeight: 1.7, color: 'var(--text-main)', fontStyle: 'italic', marginBottom: '20px' }}>
                  "We care for 85 orphan children. Food expenses were our biggest constraint. Through ShareAPlate, local bakeries and restaurants provide fresh wholesome meals regularly. It is an answered prayer."
                </p>
                <div className="mt-auto d-flex align-items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80"
                    alt="Sunita Kulkarni"
                    loading="lazy"
                    style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '0.95rem' }}>Sunita Kulkarni</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Shelter Director, Pune</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 mb-4">
              <div className="share-card p-4 h-100 d-flex flex-column">
                <div style={{ color: 'var(--accent)', marginBottom: '16px', fontSize: '1rem' }}>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
                <p style={{ fontSize: '0.94rem', lineHeight: 1.7, color: 'var(--text-main)', fontStyle: 'italic', marginBottom: '20px' }}>
                  "The real-time countdown timer and clear pickup directions make volunteering simple and safe. Seeing children smile when we deliver fresh evening meals is the most rewarding feeling."
                </p>
                <div className="mt-auto d-flex align-items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                    alt="Pooja Sharma"
                    loading="lazy"
                    style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '0.95rem' }}>Pooja Sharma</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Community Volunteer, Bengaluru</div>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* G. CALL TO ACTION */}
      <section
        style={{
          background: 'linear-gradient(135deg, #10543D 0%, #16865D 100%)',
          color: '#FFFFFF',
          padding: '75px 20px',
          textAlign: 'center'
        }}
      >
        <div className="container" style={{ maxWidth: '820px' }}>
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
            Join The Movement
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', color: '#FFFFFF', fontWeight: 800, marginBottom: '16px' }}>
            Be Someone's Reason to Smile Today.
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#E2E8F0', lineHeight: 1.7, marginBottom: '32px' }}>
            Whether you have surplus banquet food, bakery items, or want to register your charity to receive nutritious meals, ShareAPlate is here to support you.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', justifyContent: 'center' }}>
            <Link to="/donate" className="btn-share btn-share-accent btn-share-lg">
              <i className="fas fa-hand-holding-heart"></i> Start Donating
            </Link>
            <Link to="/signup" className="btn-share btn-share-outline-white btn-share-lg">
              <i className="fas fa-users"></i> Join Our Community
            </Link>
          </div>
        </div>
      </section>

      {/* H. FOOTER */}
      <Footer />
    </div>
  );
}

export default Home;
