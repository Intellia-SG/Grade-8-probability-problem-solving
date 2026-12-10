import React from 'react';
import { toDecimal, format } from '../../utils/fraction.js';

export default function ProbabilityScale({ value = { n: 1, d: 2 }, numberFormat = 'fraction' }) {
  const dec = Math.max(0, Math.min(1, toDecimal(value)));
  const x = 30 + dec * 280;

  return (
    <div style={{ width: '100%', maxWidth: 360, margin: '0 auto' }}>
      <svg viewBox="0 0 340 72" width="100%">
        <defs>
          <linearGradient id="probBarGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef5350" />
            <stop offset="50%" stopColor="#ffd54f" />
            <stop offset="100%" stopColor="#00e676" />
          </linearGradient>
        </defs>
        <line x1="30" y1="32" x2="310" y2="32" stroke="url(#probBarGrad)" strokeWidth="6" strokeLinecap="round" />
        {[0, 0.5, 1].map((t) => {
          const tx = 30 + t * 280;
          return (
            <line key={t} x1={tx} y1="24" x2={tx} y2="40" stroke="#ffffff" strokeWidth="2" />
          );
        })}
        <text x="30" y="58" fill="rgba(255,255,255,0.75)" fontSize="10" textAnchor="middle">
          0 (Impossible)
        </text>
        <text x="170" y="58" fill="rgba(255,255,255,0.75)" fontSize="10" textAnchor="middle">
          0.5 (Even)
        </text>
        <text x="310" y="58" fill="rgba(255,255,255,0.75)" fontSize="10" textAnchor="middle">
          1 (Certain)
        </text>

        {/* Marker */}
        <circle cx={x} cy="32" r="8" fill="#00e5ff" stroke="#ffffff" strokeWidth="2.5" />
        <text x={x} y="16" fill="#ffd54f" fontSize="11" fontWeight="800" textAnchor="middle">
          {format(value, numberFormat)}
        </text>
      </svg>
    </div>
  );
}

