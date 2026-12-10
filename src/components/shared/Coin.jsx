import React from 'react';

export default function Coin({ face = 'H', flipping = false, size = 88 }) {
  const isHeads = face === 'H';
  return (
    <div
      className={flipping ? 'coin-flipping' : ''}
      style={{ width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <defs>
          <linearGradient id="coinGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isHeads ? '#ffd54f' : '#00e5ff'} />
            <stop offset="100%" stopColor={isHeads ? '#f59e0b' : '#3f51b5'} />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="42" fill="url(#coinGold)" stroke="#ffffff" strokeWidth="3" />
        <circle cx="50" cy="50" r="34" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeDasharray="4,3" />
        <text
          x="50"
          y="58"
          fill="#0b0826"
          fontSize="30"
          fontWeight="900"
          fontFamily="var(--font-display)"
          textAnchor="middle"
        >
          {isHeads ? 'H' : 'T'}
        </text>
      </svg>
    </div>
  );
}

