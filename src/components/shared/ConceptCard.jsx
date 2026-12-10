import React, { useState, useEffect } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import Mascot from '../Mascot';

export default function ConceptCard({ title, paragraphs = [], example, onContinue }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(false);
    const timer = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(timer);
  }, [title]);

  return (
    <div
      className="glass-card"
      style={{
        padding: 24,
        borderRadius: 20,
        border: '1px solid rgba(0, 229, 255, 0.3)',
        background: 'rgba(18, 16, 56, 0.85)',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <BookOpen size={22} color="#ffd54f" />
        <h3 style={{ fontFamily: 'var(--font-display)', color: '#ffd54f', fontSize: '1.35rem', margin: 0 }}>
          {title}
        </h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {paragraphs.map((p, i) => (
          <p key={i} style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '1.02rem' }}>
            {p}
          </p>
        ))}
      </div>

      {example && (
        <div
          style={{
            background: 'rgba(0, 229, 255, 0.08)',
            border: '1px solid rgba(0, 229, 255, 0.25)',
            borderRadius: 14,
            padding: 14,
          }}
        >
          <div style={{ fontWeight: 800, color: '#00e5ff', marginBottom: 6 }}>
            Worked Example: {example.problem}
          </div>
          <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            {example.steps.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ul>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Mascot mood="happy" size="small" />
          <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            Learn the rule first, then test it in the lab!
          </span>
        </div>

        <button
          className="btn btn-primary"
          onClick={onContinue}
          style={{ opacity: ready ? 1 : 0.85 }}
        >
          <span>Start Station</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}

