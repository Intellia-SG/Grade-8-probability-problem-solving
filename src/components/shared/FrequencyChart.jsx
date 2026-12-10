import React from 'react';

export default function FrequencyChart({ history = [], theoretical = 0.5, hideTheoretical = false }) {
  const w = 420;
  const h = 210;
  const padL = 42;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;

  const mapX = (trials) => {
    const t = Math.max(1, Math.min(1000, trials));
    return padL + (Math.log10(t) / 3) * innerW;
  };
  const mapY = (val) => padT + (1 - Math.max(0, Math.min(1, val))) * innerH;

  const points = history.map((pt) => `${mapX(pt.x).toFixed(1)},${mapY(pt.y).toFixed(1)}`).join(' ');
  const theoY = mapY(theoretical);

  return (
    <div style={{ width: '100%', maxWidth: 460 }}>
      <svg viewBox={`0 0 ${w} ${h}`} width="100%" style={{ background: 'rgba(10,10,46,0.7)', borderRadius: 14, border: '1px solid rgba(255,255,255,0.14)' }}>
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((yVal) => {
          const y = mapY(yVal);
          return (
            <g key={yVal}>
              <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="rgba(255,255,255,0.1)" strokeDasharray="3,3" />
              <text x={padL - 6} y={y + 4} fill="rgba(255,255,255,0.65)" fontSize="10" textAnchor="end">
                {yVal.toFixed(2)}
              </text>
            </g>
          );
        })}

        {/* X-axis log ticks */}
        {[1, 10, 100, 1000].map((t) => {
          const x = mapX(t);
          return (
            <g key={t}>
              <line x1={x} y1={padT} x2={x} y2={h - padB} stroke="rgba(255,255,255,0.1)" />
              <text x={x} y={h - 12} fill="rgba(255,255,255,0.7)" fontSize="10" textAnchor="middle">
                {t}
              </text>
            </g>
          );
        })}

        {/* Theoretical dashed cyan line */}
        {!hideTheoretical && (
          <g>
            <line
              x1={padL}
              y1={theoY}
              x2={w - padR}
              y2={theoY}
              stroke="#00e5ff"
              strokeWidth="2"
              strokeDasharray="6,4"
            />
            <text x={w - padR - 4} y={theoY - 6} fill="#00e5ff" fontSize="10" fontWeight="700" textAnchor="end">
              Theory ({theoretical.toFixed(3)})
            </text>
          </g>
        )}

        {/* Experimental polyline */}
        {history.length > 1 && (
          <polyline
            fill="none"
            stroke="#fbbf24"
            strokeWidth="2.5"
            strokeLinejoin="round"
            points={points}
          />
        )}
        {history.length > 0 && (
          <circle
            cx={mapX(history[history.length - 1].x)}
            cy={mapY(history[history.length - 1].y)}
            r="4.5"
            fill="#fbbf24"
            stroke="#ffffff"
            strokeWidth="1.5"
          />
        )}
      </svg>
    </div>
  );
}

