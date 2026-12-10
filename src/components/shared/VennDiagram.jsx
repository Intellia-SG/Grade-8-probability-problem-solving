import React from 'react';

export default function VennDiagram({
  labels = ['Set A', 'Set B'],
  onlyA = 0,
  onlyB = 0,
  both = 0,
  neither = 0,
  highlight = null,
}) {
  const hlA = highlight === 'onlyA' || highlight === 'union';
  const hlB = highlight === 'onlyB' || highlight === 'union';
  const hlBoth = highlight === 'both' || highlight === 'union';
  const hlNeither = highlight === 'neither';

  return (
    <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
      <svg viewBox="0 0 360 210" width="340" height="200">
        {/* Universal set box */}
        <rect
          x="10"
          y="10"
          width="340"
          height="190"
          rx="16"
          fill={hlNeither ? 'rgba(255, 193, 7, 0.14)' : 'rgba(12, 10, 42, 0.7)'}
          stroke={hlNeither ? '#ffd54f' : '#3f51b5'}
          strokeWidth="2.5"
        />

        {/* Circle A */}
        <circle
          cx="135"
          cy="108"
          r="66"
          fill={hlA ? 'rgba(0, 229, 255, 0.28)' : 'rgba(0, 229, 255, 0.12)'}
          stroke="#00e5ff"
          strokeWidth="2.5"
        />

        {/* Circle B */}
        <circle
          cx="225"
          cy="108"
          r="66"
          fill={hlB ? 'rgba(255, 64, 129, 0.28)' : 'rgba(255, 64, 129, 0.12)'}
          stroke="#ff4081"
          strokeWidth="2.5"
        />

        {/* Labels */}
        <text x="95" y="34" fill="#00e5ff" fontSize="12" fontWeight="800" textAnchor="middle">
          {labels[0]}
        </text>
        <text x="265" y="34" fill="#ff80ab" fontSize="12" fontWeight="800" textAnchor="middle">
          {labels[1]}
        </text>

        {/* Region counts */}
        <text x="102" y="114" fill="#ffffff" fontSize="20" fontWeight="900" textAnchor="middle">
          {onlyA}
        </text>
        <text
          x="180"
          y="114"
          fill={hlBoth ? '#ffd54f' : '#ffffff'}
          fontSize="20"
          fontWeight="900"
          textAnchor="middle"
        >
          {both}
        </text>
        <text x="258" y="114" fill="#ffffff" fontSize="20" fontWeight="900" textAnchor="middle">
          {onlyB}
        </text>

        {/* Neither count */}
        <text
          x="325"
          y="184"
          fill={hlNeither ? '#ffd54f' : 'rgba(255,255,255,0.8)'}
          fontSize="15"
          fontWeight="800"
          textAnchor="end"
        >
          Neither: {neither}
        </text>
      </svg>
    </div>
  );
}

