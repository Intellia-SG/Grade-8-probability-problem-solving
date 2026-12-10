import React from 'react';

const SYMBOLS = [
  '1/2',
  '3/8',
  'P(A)',
  '0.25',
  '75%',
  '1/6',
  'n(S)',
  'A ∩ B',
  'A ∪ B',
  'A′',
  '1/36',
  '0.375',
];

export default function FloatingSymbols() {
  return (
    <div className="floating-numbers" aria-hidden="true">
      {SYMBOLS.map((sym, i) => {
        const top = (i * 9 + 4) % 92;
        const left = (i * 15 + 3) % 94;
        const duration = 20 + (i % 6) * 5;
        const delay = (i * 2.1) % 12;
        return (
          <span
            key={i}
            className="floating-number"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`,
            }}
          >
            {sym}
          </span>
        );
      })}
    </div>
  );
}

