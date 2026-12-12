'use client';

import { useEffect, useState } from 'react';

const NOTIFICATIONS = [
  { name: 'Alex M.', action: 'completed the Finance trial', time: '2m ago' },
  { name: 'Priya K.', action: 'crushed the Coding bug challenge', time: '5m ago' },
  { name: 'Marcus T.', action: 'earned 95/100 at Stripe trial', time: '12m ago' },
  { name: 'Sarah L.', action: 'started the Marketing campaign trial', time: '18m ago' },
];

export default function LiveTicker() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % NOTIFICATIONS.length);
        setVisible(true);
      }, 300);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const item = NOTIFICATIONS[index];

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      left: '24px',
      background: 'rgba(18, 18, 22, 0.85)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      padding: '10px 16px',
      borderRadius: '12px',
      zIndex: 90,
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(10px)',
      transition: 'all 0.3s ease',
      pointerEvents: 'none'
    }}>
      <span style={{
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        backgroundColor: '#2dd4bf',
        boxShadow: '0 0 8px #2dd4bf'
      }} />
      <div style={{ fontSize: '0.82rem', color: '#d1d5db' }}>
        <strong style={{ color: '#fff' }}>{item.name}</strong> {item.action}
        <span style={{ color: '#6b7280', marginLeft: '6px' }}>{item.time}</span>
      </div>
    </div>
  );
}
