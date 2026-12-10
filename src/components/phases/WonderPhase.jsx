import React, { useState, useEffect } from 'react';
import { ArrowRight, RotateCw } from 'lucide-react';
import Mascot from '../Mascot';
import Spinner from '../shared/Spinner';
import { wonderNarration } from '../../utils/narration';
import { narrate, playClick, playSFX } from '../../utils/audio';

const GOLDEN_SECTORS = Array.from({ length: 8 }, (_, i) =>
  i < 3 ? { colour: '#fbbf24', label: 'GOLD' } : { colour: '#4f46e5', label: 'BLUE' }
);

export default function WonderPhase({ onNext, audioEnabled, wonderVote, onVote }) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [lastSpinLabel, setLastSpinLabel] = useState(null);

  useEffect(() => {
    narrate(wonderNarration(), audioEnabled);
  }, [audioEnabled]);

  const handleTestSpin = () => {
    if (spinning) return;
    playSFX('spin');
    setSpinning(true);
    const chosenIdx = Math.floor(Math.random() * 8);
    const slice = 360 / 8;
    const targetCentre = chosenIdx * slice + slice / 2;
    const nextRot = rotation + 360 * 5 + (360 - (targetCentre % 360));
    setRotation(nextRot);
    setTimeout(() => {
      setSpinning(false);
      setLastSpinLabel(GOLDEN_SECTORS[chosenIdx].label);
    }, 2250);
  };

  return (
    <div className="phase-container wonder-phase">
      <div className="glass-card phase-card">
        <div className="phase-header">
          <div>
            <span className="phase-tag">PHASE 1 — WONDER</span>
            <h2>The Golden Spinner Mystery</h2>
          </div>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            World Youth Games Festival 🌍
          </span>
        </div>

        <div className="wonder-content-grid">
          {/* Visual Interactive Spinner Display */}
          <div className="wonder-visual-panel">
            <div
              style={{
                padding: '6px 16px',
                borderRadius: 999,
                background: 'rgba(255, 193, 7, 0.18)',
                border: '1px solid #ffd54f',
                color: '#ffd54f',
                fontWeight: 900,
                fontSize: '0.92rem',
                letterSpacing: '0.04em',
              }}
            >
              🎪 STALL SIGN: &quot;WIN 1 IN EVERY 2 SPINS!&quot;
            </div>

            <div className="interactive-svg-stage" style={{ width: 280, height: 280, padding: 14 }}>
              <Spinner sectors={GOLDEN_SECTORS} size={240} rotation={rotation} spinning={spinning} />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button className="btn btn-secondary" onClick={handleTestSpin} disabled={spinning}>
                <RotateCw size={16} />
                <span>{spinning ? 'Spinning...' : 'Test Spin'}</span>
              </button>
              {lastSpinLabel && (
                <span
                  style={{
                    fontWeight: 800,
                    color: lastSpinLabel === 'GOLD' ? '#ffd54f' : '#00e5ff',
                  }}
                >
                  Landed on: {lastSpinLabel}!
                </span>
              )}
            </div>
          </div>

          {/* Wonder Story Hook & Vote Card */}
          <div className="wonder-text-panel">
            <div className="wonder-speech-bubble">
              <p className="wonder-lead-text">
                At the World Youth Games Festival, a stall sign says: &apos;Spin the Golden Spinner — win 1 in every 2 spins!&apos;
              </p>
              <p className="wonder-question-text" style={{ color: '#ffd54f', fontSize: '1.15rem', marginTop: 10 }}>
                🤔 The spinner has 8 equal sections. Only 3 of them are gold. Is the sign telling the truth?
              </p>
            </div>

            <div className="mystery-angle-box glass-card" style={{ padding: 18 }}>
              <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)', display: 'block', marginBottom: 12 }}>
                Cast your Detective Prediction before investigating:
              </span>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                {[
                  { id: 'true', label: '✅ True (Fair 1 in 2)' },
                  { id: 'false', label: '❌ False (Misleading!)' },
                  { id: 'unsure', label: '🤔 Not Sure Yet' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    className={`btn ${wonderVote === opt.id ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ padding: '10px 16px', fontSize: '0.92rem' }}
                    onClick={() => {
                      playClick();
                      onVote(opt.id);
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {wonderVote && (
                <p style={{ margin: '12px 0 0', fontSize: '0.88rem', color: '#81c784', textAlign: 'center' }}>
                  Prediction locked in! We&apos;ll check your evidence at the end of the Story.
                </p>
              )}
            </div>

            {/* Mascot Dicey reaction */}
            <div className="wonder-mascot-row" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <Mascot mood={wonderVote ? 'curious' : 'thinking'} size="medium" />
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', fontStyle: 'italic', margin: 0 }}>
                &quot;Hmm… sounds too good to be true. Let&apos;s investigate with PROBABILITY!&quot;
              </p>
            </div>

            {/* Navigation Button */}
            <button
              className="btn btn-primary"
              onClick={onNext}
              style={{ alignSelf: 'flex-start', marginTop: 6 }}
            >
              <span>Enter The Story</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

