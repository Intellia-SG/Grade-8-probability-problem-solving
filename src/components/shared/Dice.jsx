import React from 'react';

const PIPS = {
  1: [[50, 50]],
  2: [[30, 30], [70, 70]],
  3: [[30, 30], [50, 50], [70, 70]],
  4: [[30, 30], [70, 30], [30, 70], [70, 70]],
  5: [[30, 30], [70, 30], [50, 50], [30, 70], [70, 70]],
  6: [[30, 26], [70, 26], [30, 50], [70, 50], [30, 74], [70, 74]],
};

export default function Dice({ value = 6, rolling = false, size = 84 }) {
  const pips = PIPS[value] || PIPS[6];
  return (
    <div
      className={rolling ? 'dice-tumbling' : ''}
      style={{ width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <rect
          x="8"
          y="8"
          width="84"
          height="84"
          rx="18"
          fill="#1a1a5e"
          stroke="#00e5ff"
          strokeWidth="3.5"
        />
        {pips.map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="7.5" fill="#ffd54f" />
        ))}
      </svg>
    </div>
  );
}

