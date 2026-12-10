import React from 'react';

export default function Mascot({ mood = 'idle', size = 'medium', className = '' }) {
  const sizePx = size === 'large' ? 120 : size === 'medium' ? 80 : 50;

  return (
    <div
      className={`mascot-robot mascot-mood-${mood} ${className}`}
      style={{ width: sizePx, height: sizePx }}
      title={`Dicey (${mood})`}
    >
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="diceyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00e5ff" />
            <stop offset="50%" stopColor="#3f51b5" />
            <stop offset="100%" stopColor="#7c5cbf" />
          </linearGradient>
          <filter id="diceyGlow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Detective Cap Brim & Crown */}
        <path d="M 28 22 Q 50 8 72 22 Z" fill="#ffd54f" stroke="#ffffff" strokeWidth="1.5" />
        <ellipse cx="50" cy="22" rx="28" ry="4.5" fill="#f9a825" stroke="#ffffff" strokeWidth="1.2" />

        {/* Rounded Cube Body (Dice Face) */}
        <rect
          x="16"
          y="24"
          width="68"
          height="64"
          rx="14"
          fill="url(#diceyGrad)"
          filter="url(#diceyGlow)"
          stroke="#ffffff"
          strokeWidth="2.5"
        />

        {/* Corner Dice Pips */}
        <circle cx="26" cy="34" r="3" fill="rgba(255,255,255,0.65)" />
        <circle cx="74" cy="34" r="3" fill="rgba(255,255,255,0.65)" />
        <circle cx="26" cy="78" r="3" fill="rgba(255,255,255,0.65)" />
        <circle cx="74" cy="78" r="3" fill="rgba(255,255,255,0.65)" />

        {/* Visor Screen */}
        <rect x="26" y="38" width="48" height="32" rx="10" fill="#0b0826" stroke="#00e5ff" strokeWidth="1.5" />

        {/* Eyes / Pips based on mood */}
        {mood === 'happy' || mood === 'celebrating' ? (
          <>
            <path d="M 35 51 Q 40 44 45 51" stroke="#00e5ff" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 55 51 Q 60 44 65 51" stroke="#00e5ff" strokeWidth="3" fill="none" strokeLinecap="round" />
          </>
        ) : mood === 'thinking' || mood === 'curious' ? (
          <>
            <circle cx="40" cy="50" r="3.5" fill="#ffd54f" />
            <text x="58" y="55" fill="#ffd54f" fontSize="14" fontWeight="900" textAnchor="middle">?</text>
          </>
        ) : (
          <>
            <circle cx="40" cy="50" r="3.5" fill="#00e5ff" />
            <circle cx="60" cy="50" r="3.5" fill="#00e5ff" />
          </>
        )}

        {/* Mouth */}
        {mood === 'celebrating' || mood === 'happy' ? (
          <path d="M 42 60 Q 50 67 58 60" stroke="#ff4081" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        ) : mood === 'thinking' ? (
          <line x1="44" y1="61" x2="56" y2="60" stroke="#ffd54f" strokeWidth="2" strokeLinecap="round" />
        ) : (
          <path d="M 43 60 Q 50 64 57 60" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" />
        )}
      </svg>
    </div>
  );
}

