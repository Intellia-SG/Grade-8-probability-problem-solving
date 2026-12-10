import React from 'react';

export default function Spinner({ sectors = [], size = 240, rotation = 0, spinning = false }) {
  const n = sectors.length || 8;
  const cx = 120;
  const cy = 120;
  const r = 104;
  const sliceAngle = 360 / n;

  const polar = (deg, rad) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
  };

  return (
    <div style={{ position: 'relative', width: size, height: size, margin: '0 auto' }}>
      {/* Top Pointer */}
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        style={{
          position: 'absolute',
          top: -6,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 5,
          filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.6))',
        }}
      >
        <polygon points="14,26 4,4 24,4" fill="#ffd54f" stroke="#ffffff" strokeWidth="2" />
      </svg>

      <svg viewBox="0 0 240 240" width={size} height={size}>
        <circle cx={cx} cy={cy} r={r + 6} fill="#0b0826" stroke="#2e337d" strokeWidth="4" />
        <g
          className="spinner-wheel"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning ? 'transform 2.2s cubic-bezier(0.17, 0.67, 0.21, 1)' : 'none',
          }}
        >
          {sectors.map((sec, idx) => {
            const startDeg = idx * sliceAngle;
            const endDeg = startDeg + sliceAngle;
            const [x1, y1] = polar(startDeg, r);
            const [x2, y2] = polar(endDeg, r);
            const largeArc = sliceAngle > 180 ? 1 : 0;
            const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
            const midDeg = startDeg + sliceAngle / 2;
            const [lx, ly] = polar(midDeg, r * 0.66);
            return (
              <g key={idx}>
                <path d={d} fill={sec.colour} stroke="#0b0826" strokeWidth="2" />
                {sec.label && (
                  <text
                    x={lx}
                    y={ly}
                    fill="#ffffff"
                    fontSize={n > 8 ? '9' : '11'}
                    fontWeight="800"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    style={{ textShadow: '0 1px 3px rgba(0,0,0,0.85)' }}
                  >
                    {sec.label.slice(0, 4).toUpperCase()}
                  </text>
                )}
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r="14" fill="#ffd54f" stroke="#0b0826" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
}

