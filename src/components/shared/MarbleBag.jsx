import React from 'react';

const COLOUR_HEX = {
  gold: '#fbbf24',
  cyan: '#06b6d4',
  emerald: '#10b981',
  rose: '#f43f5e',
  indigo: '#6366f1',
  amber: '#f59e0b',
  purple: '#a855f7',
  red: '#ef4444',
  blue: '#3b82f6',
  green: '#22c55e',
  yellow: '#eab308',
  orange: '#f97316',
};

export default function MarbleBag({ counts = {} }) {
  const entries = Object.entries(counts);
  const marbles = [];
  entries.forEach(([colour, count]) => {
    for (let i = 0; i < Math.min(count, 14); i++) {
      marbles.push(colour);
    }
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
      <svg viewBox="0 0 220 150" width="220" height="150">
        {/* Jar outline */}
        <path
          d="M 55 24 L 165 24 L 175 45 L 180 128 Q 180 142 162 142 L 58 142 Q 40 142 40 128 L 45 45 Z"
          fill="rgba(255,255,255,0.06)"
          stroke="#00e5ff"
          strokeWidth="2.5"
        />
        <rect x="52" y="16" width="116" height="10" rx="5" fill="#2e337d" stroke="#00e5ff" strokeWidth="1.5" />

        {marbles.slice(0, 24).map((col, i) => {
          const row = Math.floor(i / 6);
          const colIdx = i % 6;
          const cx = 62 + colIdx * 19 + (row % 2 ? 5 : 0);
          const cy = 124 - row * 19;
          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="8.5"
              fill={COLOUR_HEX[col] || '#fbbf24'}
              stroke="#ffffff"
              strokeWidth="1.2"
            />
          );
        })}
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
        {entries.map(([col, cnt]) => (
          <span
            key={col}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '4px 12px',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.18)',
              fontSize: '0.85rem',
              fontWeight: 700,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: COLOUR_HEX[col] || '#fbbf24',
              }}
            />
            <span>
              {cnt} {col}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

