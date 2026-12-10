import React from 'react';
import { format, complement } from '../../utils/fraction.js';

export default function TreeDiagram({ stages = [], numberFormat = 'fraction', highlight }) {
  if (stages.length < 2) return null;
  const s1 = stages[0];
  const s2 = stages[1];
  const pA = s1.p;
  const pNotA = complement(pA);
  const pB = s2.p;
  const pNotB = complement(pB);

  const branches = [
    { top: true, subTop: true, label1: s1.label.slice(0, 12), p1: pA, label2: s2.label.slice(0, 12), p2: pB, y: 36, match: highlight === 'both' || highlight === 'at_least_one' },
    { top: true, subTop: false, label1: s1.label.slice(0, 12), p1: pA, label2: `Not ${s2.label.slice(0, 9)}`, p2: pNotB, y: 84, match: highlight === 'exactly_one' || highlight === 'at_least_one' },
    { top: false, subTop: true, label1: `Not ${s1.label.slice(0, 9)}`, p1: pNotA, label2: s2.label.slice(0, 12), p2: pB, y: 136, match: highlight === 'exactly_one' || highlight === 'at_least_one' },
    { top: false, subTop: false, label1: `Not ${s1.label.slice(0, 9)}`, p1: pNotA, label2: `Not ${s2.label.slice(0, 9)}`, p2: pNotB, y: 184, match: highlight === 'neither' },
  ];

  return (
    <div style={{ width: '100%', overflowX: 'auto', display: 'flex', justifyContent: 'center' }}>
      <svg viewBox="0 0 440 220" width="440" height="220">
        {/* Stage 1 nodes */}
        <circle cx="24" cy="110" r="6" fill="#ffd54f" />
        <line x1="24" y1="110" x2="170" y2="60" stroke="#00e5ff" strokeWidth="2.5" />
        <line x1="24" y1="110" x2="170" y2="160" stroke="#7c5cbf" strokeWidth="2.5" />

        <text x="95" y="72" fill="#00e5ff" fontSize="11" fontWeight="800" textAnchor="middle">
          {format(pA, numberFormat)}
        </text>
        <text x="95" y="152" fill="#c4b5fd" fontSize="11" fontWeight="800" textAnchor="middle">
          {format(pNotA, numberFormat)}
        </text>

        <circle cx="170" cy="60" r="5" fill="#00e5ff" />
        <circle cx="170" cy="160" r="5" fill="#7c5cbf" />

        {/* Stage 2 branches */}
        {branches.map((b, i) => {
          const startY = b.top ? 60 : 160;
          const strokeCol = b.match ? '#fbbf24' : 'rgba(255,255,255,0.45)';
          return (
            <g key={i}>
              <line
                x1="170"
                y1={startY}
                x2="330"
                y2={b.y}
                stroke={strokeCol}
                strokeWidth={b.match ? 3 : 2}
              />
              <text
                x="250"
                y={(startY + b.y) / 2 - 4}
                fill={b.match ? '#ffd54f' : 'rgba(255,255,255,0.8)'}
                fontSize="10.5"
                fontWeight="700"
                textAnchor="middle"
              >
                {format(b.p2, numberFormat)}
              </text>
              <circle cx="330" cy={b.y} r="4.5" fill={strokeCol} />
              <text x="342" y={b.y + 4} fill="#ffffff" fontSize="10.5" fontWeight="700">
                {b.top ? '✓' : '✗'} &amp; {b.subTop ? '✓' : '✗'}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

