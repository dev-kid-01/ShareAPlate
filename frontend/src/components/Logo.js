import React from 'react';
import { Link } from 'react-router-dom';

/**
 * ShareAPlate Vector Logo Component
 * Symbolizing: Food plate, heartfelt care, and community sharing hands
 */
export const LogoIcon = ({ size = 38, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shareaplate-logo-icon ${className}`}
  >
    {/* Outer Plate Base Ring */}
    <circle cx="32" cy="32" r="30" fill="url(#plateGradient)" stroke="#10543D" strokeWidth="2.5" />
    
    {/* Inner Plate Rim */}
    <circle cx="32" cy="32" r="23" fill="#FFFFFF" fillOpacity="0.12" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="3 2" />

    {/* Center Serving Plate Dish */}
    <circle cx="32" cy="32" r="18" fill="#FFFFFF" />

    {/* Heart in Center - Spreading Care & Hope */}
    <path
      d="M32 39.5
         C32 39.5 22 33 22 26.5
         C22 23.46 24.46 21 27.5 21
         C29.4 21 31.06 21.98 32 23.47
         C32.94 21.98 34.6 21 36.5 21
         C39.54 21 42 23.46 42 26.5
         C42 33 32 39.5 32 39.5Z"
      fill="url(#heartGradient)"
    />

    {/* Left Sharing Hand Cradle */}
    <path
      d="M14 36
         C14 43.5 21.5 50 31 50
         C32.5 50 33 48.5 32 47.5
         C25 45 19 40 18 35.5
         C17.5 33.5 15 34 14 36Z"
      fill="#FFFFFF"
      opacity="0.9"
    />

    {/* Right Sharing Hand Cradle */}
    <path
      d="M50 36
         C50 43.5 42.5 50 33 50
         C31.5 50 31 48.5 32 47.5
         C39 45 45 40 46 35.5
         C46.5 33.5 49 34 50 36Z"
      fill="#FFFFFF"
      opacity="0.9"
    />

    {/* Small Warm Hope Sparkle / Leaf Accent */}
    <circle cx="39" cy="23.5" r="1.8" fill="#FFF7ED" />

    {/* Gradient Definitions */}
    <defs>
      <linearGradient id="plateGradient" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
        <stop stopColor="#16865D" />
        <stop offset="1" stopColor="#10543D" />
      </linearGradient>
      <linearGradient id="heartGradient" x1="22" y1="21" x2="42" y2="39.5" gradientUnits="userSpaceOnUse">
        <stop stopColor="#E06D20" />
        <stop offset="1" stopColor="#C85210" />
      </linearGradient>
    </defs>
  </svg>
);

const Logo = ({
  size = 40,
  showTagline = false,
  inverted = false,
  linkTo = "/",
  className = ""
}) => {
  const content = (
    <div className={`shareaplate-brand-wrapper ${className}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
      <LogoIcon size={size} />
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
        <span
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 800,
            fontSize: size * 0.52,
            letterSpacing: '-0.02em',
            color: inverted ? '#FFFFFF' : '#10543D'
          }}
        >
          Share<span style={{ color: inverted ? '#A7F3D0' : '#16865D' }}>A</span>Plate
        </span>
        {showTagline && (
          <span
            style={{
              fontSize: '10px',
              fontWeight: 500,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              color: inverted ? 'rgba(255,255,255,0.75)' : '#64748B',
              marginTop: '2px'
            }}
          >
            Share Food • Spread Hope
          </span>
        )}
      </div>
    </div>
  );

  if (linkTo) {
    return (
      <Link to={linkTo} style={{ textDecoration: 'none', color: 'inherit' }}>
        {content}
      </Link>
    );
  }

  return content;
};

export default Logo;
