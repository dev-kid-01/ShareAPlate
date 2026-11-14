import React, { useRef, useState, useEffect } from 'react';

const Timer = ({ items }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
    isExpired: false
  });

  const intervalRef = useRef(null);

  useEffect(() => {
    if (!items) return;

    const targetTime = new Date(items).getTime();

    const updateTimer = () => {
      const now = Date.now();
      const distance = targetTime - now;

      if (distance <= 0) {
        setTimeLeft({
          days: '00',
          hours: '00',
          minutes: '00',
          seconds: '00',
          isExpired: true
        });
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
        return;
      }

      const d = Math.floor(distance / (1000 * 60 * 60 * 24));
      const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({
        days: String(d).padStart(2, '0'),
        hours: String(h).padStart(2, '0'),
        minutes: String(m).padStart(2, '0'),
        seconds: String(s).padStart(2, '0'),
        isExpired: false
      });
    };

    updateTimer();
    intervalRef.current = setInterval(updateTimer, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [items]);

  if (timeLeft.isExpired) {
    return (
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--danger)', fontSize: '0.85rem', fontWeight: 600 }}>
        <i className="fas fa-exclamation-triangle"></i>
        <span>Listing Expired</span>
      </div>
    );
  }

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#D97706', fontSize: '0.85rem', fontWeight: 600 }}>
      <i className="fas fa-hourglass-half"></i>
      <span>
        Safe for: {timeLeft.days !== '00' ? `${timeLeft.days}d ` : ''}{timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
      </span>
    </div>
  );
};

export default Timer;
