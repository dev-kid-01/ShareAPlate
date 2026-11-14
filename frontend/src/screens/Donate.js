import React, { useState, useContext } from "react";
import { Link, useHistory } from "react-router-dom";
import { AuthContext } from '../context/auth-context';
import { useHttpClient } from '../hooks/http-hook';
import Header from '../components/Header';
import Footer from '../components/Footer';
import moment from 'moment';

const FOOD_PRESET_IMAGES = [
  { name: 'Cooked Curry & Rice', url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80' },
  { name: 'Fresh Bakery & Breads', url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80' },
  { name: 'Nutritious Khichdi', url: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80' },
  { name: 'Fresh Produce / Veggies', url: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80' },
  { name: 'Boxed Meals / Snacks', url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80' }
];

function Donate() {
  const auth = useContext(AuthContext);
  const { sendRequest } = useHttpClient();
  const history = useHistory();

  const [funcname, setFuncname] = useState("Community / Catering Surplus");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState("");
  const [quality, setQuality] = useState("5");
  const [foodtype, setFoodtype] = useState("Cooked Meals");
  const [cookedtime, setCookedtime] = useState(() => {
    return moment().subtract(1, 'hours').format('YYYY-MM-DDTHH:mm');
  });
  const [expirytime, setExpirytime] = useState(() => {
    return moment().add(8, 'hours').format('YYYY-MM-DDTHH:mm');
  });
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [selectedImage, setSelectedImage] = useState(FOOD_PRESET_IMAGES[0].url);
  const [customImageUrl, setCustomImageUrl] = useState("");
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [safetyChecked, setSafetyChecked] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // Require auth to donate
  if (!auth.isLoggedIn && !localStorage.getItem('userData')) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-subtle)' }}>
        <Header />
        <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 20px' }}>
          <div className="share-card p-5 text-center" style={{ maxWidth: '520px' }}>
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
                margin: '0 auto 20px auto'
              }}
            >
              <i className="fas fa-lock"></i>
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '12px' }}>
              Authentication Required
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '24px' }}>
              To ensure community accountability and food safety standards, please sign in or register before listing a surplus food donation.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <Link to="/login" className="btn-share btn-share-outline">
                <i className="fas fa-sign-in-alt"></i> Sign In
              </Link>
              <Link to="/signup" className="btn-share btn-share-primary">
                <i className="fas fa-user-plus"></i> Create Account
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Handle local image file upload & preview
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrorMsg("Selected image is larger than 5MB. Please choose a smaller photo.");
        return;
      }
      setUploadedFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
        setCustomImageUrl("");
      };
      reader.readAsDataURL(file);
    }
  };

  const isTimingValid = !moment(cookedtime).isAfter(moment(expirytime));
  const isFutureExpiry = moment(expirytime).isAfter(moment());

  const activeDisplayImage = customImageUrl.trim() || selectedImage;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!safetyChecked) {
      setErrorMsg("Please certify the food safety and hygiene declaration before posting.");
      return;
    }

    if (!isTimingValid) {
      setErrorMsg("Preparation/Cooked time cannot be later than Expiry time.");
      return;
    }

    if (!isFutureExpiry) {
      setErrorMsg("Expiry time must be in the future.");
      return;
    }

    setLoading(true);

    const baseUrl = process.env.REACT_APP_NODE_BASE_API_URL || process.env.NODE_BASE_API_URL || 'http://localhost:5000/api/';

    try {
      const responseData = await sendRequest(
        baseUrl + 'users/donate',
        'POST',
        JSON.stringify({
          funcname: funcname.trim() || 'General Food Donation',
          name: name.trim(),
          mobile: parseInt(mobile.replace(/\D/g, ''), 10) || 9876543210,
          description: description.trim(),
          quantity: quantity.trim(),
          quality: parseInt(quality, 10) || 5,
          foodtype,
          cookedtime,
          expirytime,
          address: address.trim() || 'Central Redistribution Point',
          city: city.trim() || 'Metropolis',
          state: state.trim() || 'State',
          lat: 20.9121,
          lng: 70.3819,
          Url: activeDisplayImage
        }),
        {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + auth.token
        }
      );

      setLoading(false);

      if (responseData && (responseData.foodId || responseData.userId)) {
        setSuccessMsg("Food donation published successfully! Redirecting to catalog...");
        setTimeout(() => {
          history.push('/reqforfood');
        }, 1200);
      } else {
        setErrorMsg(
          typeof responseData === 'string'
            ? responseData
            : (responseData && responseData.message) || "Unable to save food donation. Please verify all details."
        );
      }
    } catch (err) {
      setLoading(false);
      setErrorMsg("Server error when saving donation. Please verify your connection.");
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-subtle)' }}>
      <Header />

      <main style={{ flex: 1, padding: '50px 20px' }}>
        <div className="container" style={{ maxWidth: '960px' }}>
          
          {/* Header Banner */}
          <div className="text-center mb-5">
            <span className="section-tag" style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}>
              Rescue & Nourish
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.7rem)', fontWeight: 800, color: 'var(--secondary)', marginBottom: '10px' }}>
              Donate Surplus Food
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '620px', margin: '0 auto' }}>
              Fill in the details below so certified NGOs and community shelters can coordinate timely and hygienic pickup.
            </p>
          </div>

          <div
            className="share-card-static"
            style={{
              padding: '40px',
              backgroundColor: '#FFFFFF',
              boxShadow: 'var(--shadow-lg)',
              borderRadius: 'var(--radius-xl)'
            }}
          >
            {/* Error Message */}
            {errorMsg && (
              <div
                className="share-badge-danger animate-fade-in"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: '24px',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  textTransform: 'none'
                }}
              >
                <i className="fas fa-exclamation-circle" style={{ fontSize: '1.1rem' }}></i>
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Success Message */}
            {successMsg && (
              <div
                className="share-badge-success animate-fade-in"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: '24px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  textTransform: 'none'
                }}
              >
                <i className="fas fa-check-circle" style={{ fontSize: '1.1rem' }}></i>
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>

              {/* Section 1: Basic Food Details */}
              <div style={{ marginBottom: '32px' }}>
                <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--secondary)', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px', marginBottom: '18px' }}>
                  <i className="fas fa-utensils" style={{ color: 'var(--primary)', marginRight: '8px' }}></i>
                  1. Food Particulars
                </h4>

                <div className="row">
                  <div className="col-md-6">
                    <div className="share-input-group">
                      <label className="share-input-label" htmlFor="foodName">
                        Food Title / Dish Name *
                      </label>
                      <input
                        id="foodName"
                        type="text"
                        className="share-input"
                        placeholder="e.g. Steamed Basmati Rice & Mixed Dal"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="share-input-group">
                      <label className="share-input-label" htmlFor="foodCategory">
                        Food Category *
                      </label>
                      <select
                        id="foodCategory"
                        className="share-select"
                        value={foodtype}
                        onChange={(e) => setFoodtype(e.target.value)}
                        required
                      >
                        <option value="Cooked Meals">Cooked Meals (Warm / Hot)</option>
                        <option value="Bakery & Grains">Bakery & Grains (Breads, Pastries)</option>
                        <option value="Fresh Produce">Fresh Produce (Vegetables, Fruits)</option>
                        <option value="Packaged Items">Packaged / Dry Rations</option>
                        <option value="Beverages & Dairy">Beverages & Dairy</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6">
                    <div className="share-input-group">
                      <label className="share-input-label" htmlFor="foodQuantity">
                        Approximate Quantity / Portions *
                      </label>
                      <input
                        id="foodQuantity"
                        type="text"
                        className="share-input"
                        placeholder="e.g. Feeds 50 People or 15 kg in 3 containers"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="share-input-group">
                      <label className="share-input-label" htmlFor="foodQuality">
                        Food Condition / Freshness Rating *
                      </label>
                      <select
                        id="foodQuality"
                        className="share-select"
                        value={quality}
                        onChange={(e) => setQuality(e.target.value)}
                      >
                        <option value="5">⭐⭐⭐⭐⭐ Excellent (Freshly prepared, untouched)</option>
                        <option value="4">⭐⭐⭐⭐ Very Good (Cooked within 2-3 hours)</option>
                        <option value="3">⭐⭐⭐ Good (Properly refrigerated)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="share-input-group">
                  <label className="share-input-label" htmlFor="foodDesc">
                    Food Description & Packaging *
                  </label>
                  <textarea
                    id="foodDesc"
                    rows="3"
                    className="share-input"
                    placeholder="Mention ingredients, spice level, vegetarian/non-vegetarian, and packaging (e.g., packed in clean aluminum trays)..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  ></textarea>
                </div>

                <div className="share-input-group">
                  <label className="share-input-label" htmlFor="funcName">
                    Donation Source / Occasion
                  </label>
                  <input
                    id="funcName"
                    type="text"
                    className="share-input"
                    placeholder="e.g. Wedding Reception, Corporate Lunch, Restaurant Surplus"
                    value={funcname}
                    onChange={(e) => setFuncname(e.target.value)}
                  />
                </div>
              </div>

              {/* Section 2: Timing & Safety Windows */}
              <div style={{ marginBottom: '32px' }}>
                <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--secondary)', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px', marginBottom: '18px' }}>
                  <i className="fas fa-clock" style={{ color: 'var(--accent)', marginRight: '8px' }}></i>
                  2. Preparation & Expiry Windows
                </h4>

                <div className="row">
                  <div className="col-md-6">
                    <div className="share-input-group">
                      <label className="share-input-label" htmlFor="cookedTime">
                        Prepared / Cooked Time *
                      </label>
                      <input
                        id="cookedTime"
                        type="datetime-local"
                        className={`share-input ${!isTimingValid ? 'is-invalid' : ''}`}
                        value={cookedtime}
                        onChange={(e) => setCookedtime(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="share-input-group">
                      <label className="share-input-label" htmlFor="expiryTime">
                        Safe Until (Expiry Date & Time) *
                      </label>
                      <input
                        id="expiryTime"
                        type="datetime-local"
                        className={`share-input ${!isFutureExpiry || !isTimingValid ? 'is-invalid' : ''}`}
                        value={expirytime}
                        onChange={(e) => setExpirytime(e.target.value)}
                        required
                      />
                      {(!isTimingValid || !isFutureExpiry) && (
                        <div className="share-input-error-msg">
                          <i className="fas fa-exclamation-circle"></i>
                          {!isTimingValid
                            ? "Cooked time cannot be after safe expiry."
                            : "Safe expiry must be set in the future."}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Pickup Location & Contact */}
              <div style={{ marginBottom: '32px' }}>
                <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--secondary)', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px', marginBottom: '18px' }}>
                  <i className="fas fa-map-marker-alt" style={{ color: 'var(--primary)', marginRight: '8px' }}></i>
                  3. Pickup Location & Contact
                </h4>

                <div className="share-input-group">
                  <label className="share-input-label" htmlFor="pickupAddress">
                    Street Address & Landmark *
                  </label>
                  <input
                    id="pickupAddress"
                    type="text"
                    className="share-input"
                    placeholder="e.g. Royal Banquet Hall, Gate 2, Ring Road"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </div>

                <div className="row">
                  <div className="col-md-4">
                    <div className="share-input-group">
                      <label className="share-input-label" htmlFor="pickupCity">
                        City *
                      </label>
                      <input
                        id="pickupCity"
                        type="text"
                        className="share-input"
                        placeholder="e.g. Mumbai"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="share-input-group">
                      <label className="share-input-label" htmlFor="pickupState">
                        State *
                      </label>
                      <input
                        id="pickupState"
                        type="text"
                        className="share-input"
                        placeholder="e.g. Maharashtra"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="share-input-group">
                      <label className="share-input-label" htmlFor="pickupMobile">
                        Contact Phone Number *
                      </label>
                      <input
                        id="pickupMobile"
                        type="tel"
                        className="share-input"
                        placeholder="e.g. 9876543210"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 4: Photo Selection & Live Upload Preview */}
              <div style={{ marginBottom: '32px' }}>
                <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--secondary)', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px', marginBottom: '18px' }}>
                  <i className="fas fa-camera" style={{ color: 'var(--primary)', marginRight: '8px' }}></i>
                  4. Food Photo & Live Preview
                </h4>

                {/* Live Preview Box */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '20px',
                    backgroundColor: 'var(--bg-muted)',
                    padding: '16px',
                    borderRadius: 'var(--radius-lg)',
                    marginBottom: '20px',
                    border: '1px solid var(--border-light)'
                  }}
                >
                  <img
                    src={activeDisplayImage}
                    alt="Food preview"
                    style={{
                      width: '100px',
                      height: '80px',
                      borderRadius: 'var(--radius-md)',
                      objectFit: 'cover',
                      boxShadow: 'var(--shadow-sm)'
                    }}
                    onError={(e) => {
                      e.target.src = FOOD_PRESET_IMAGES[0].url;
                    }}
                  />
                  <div>
                    <span className="share-badge share-badge-primary" style={{ marginBottom: '4px' }}>
                      <i className="fas fa-check-circle"></i> Active Preview
                    </span>
                    <div style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '0.98rem' }}>
                      {name || 'Your Food Item Title'}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      Category: {foodtype} • {quantity || 'Specified Portions'}
                    </div>
                  </div>
                </div>

                <div className="row g-3 align-items-center mb-3">
                  <div className="col-md-6">
                    <label className="share-input-label" htmlFor="fileUpload">
                      Upload Photo from Device
                    </label>
                    <input
                      id="fileUpload"
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="form-control"
                      style={{ fontSize: '0.88rem' }}
                    />
                    {uploadedFileName && (
                      <span style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 600, marginTop: '4px', display: 'block' }}>
                        <i className="fas fa-file-image"></i> {uploadedFileName}
                      </span>
                    )}
                  </div>

                  <div className="col-md-6">
                    <label className="share-input-label" htmlFor="customImage">
                      Or Direct Image URL
                    </label>
                    <input
                      id="customImage"
                      type="url"
                      className="share-input"
                      placeholder="https://images.unsplash.com/photo-..."
                      value={customImageUrl}
                      onChange={(e) => {
                        setCustomImageUrl(e.target.value);
                        setUploadedFileName("");
                      }}
                    />
                  </div>
                </div>

                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
                  Or select from verified preset photos:
                </p>

                <div className="row g-3 mb-2">
                  {FOOD_PRESET_IMAGES.map((img, idx) => (
                    <div key={idx} className="col-6 col-md-4 col-lg-2">
                      <div
                        onClick={() => {
                          setSelectedImage(img.url);
                          setCustomImageUrl("");
                          setUploadedFileName("");
                        }}
                        style={{
                          cursor: 'pointer',
                          borderRadius: 'var(--radius-md)',
                          overflow: 'hidden',
                          border: selectedImage === img.url && !customImageUrl ? '3px solid var(--primary)' : '2px solid transparent',
                          boxShadow: 'var(--shadow-xs)',
                          position: 'relative'
                        }}
                      >
                        <img src={img.url} alt={img.name} style={{ width: '100%', height: '70px', objectFit: 'cover' }} />
                        <div style={{ fontSize: '0.7rem', fontWeight: 600, padding: '4px', textAlign: 'center', backgroundColor: '#FFFFFF' }}>
                          {img.name.split(' ')[0]}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 5: Hygiene & Safety Certification */}
              <div
                style={{
                  backgroundColor: 'var(--primary-light)',
                  padding: '20px',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: '28px',
                  border: '1px solid var(--primary-subtle)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <input
                    id="safetyDeclaration"
                    type="checkbox"
                    checked={safetyChecked}
                    onChange={(e) => setSafetyChecked(e.target.checked)}
                    style={{ width: '20px', height: '20px', accentColor: 'var(--primary)', marginTop: '2px', cursor: 'pointer' }}
                    required
                  />
                  <label htmlFor="safetyDeclaration" style={{ fontSize: '0.88rem', color: 'var(--secondary)', lineHeight: 1.6, cursor: 'pointer', margin: 0 }}>
                    <strong>Food Safety & Hygiene Declaration:</strong> I hereby certify that this food was prepared and stored following hygienic standards, untouched by consumers, kept covered in clean food-grade vessels, and remains safe for human consumption within the declared expiry window.
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || !safetyChecked || !isTimingValid || !isFutureExpiry}
                className="btn-share btn-share-accent btn-share-lg"
                style={{ width: '100%' }}
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Submitting Donation Listing...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i> Publish Food Donation Listing
                  </>
                )}
              </button>

            </form>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Donate;
