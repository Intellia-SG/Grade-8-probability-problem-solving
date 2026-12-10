import React, { useState, useEffect } from 'react';
import ConceptCard from '../shared/ConceptCard';
import FractionPad from '../shared/FractionPad';
import { STATIONS } from '../../data/stationContent';
import { frac } from '../../utils/fraction';
import { narrate, playChime, playBuzz } from '../../utils/audio';
import { stationConceptNarration } from '../../utils/narration';
import { parseAnswer, isCorrectProbability } from '../../utils/answerCheck';

const RULE_CARDS = [
  { id: 'complement', label: '1 − P(A)' },
  { id: 'or_exclusive', label: 'P(A) + P(B)' },
  { id: 'or_overlap', label: 'P(A) + P(B) − P(A and B)' },
  { id: 'and_independent', label: 'P(A) × P(B)' },
  { id: 'without_replacement', label: 'P(A) × P(B | A)' },
];

const CHALLENGES = [
  {
    rule: 'complement',
    prompt: 'In Sydney, P(rain tomorrow) = 0.35. What is P(no rain)?',
    answer: frac(13, 20),
    whyNot: 'We want "NOT happening", so subtract from 1.',
  },
  {
    rule: 'or_overlap',
    prompt: 'A card from 1–20 is drawn. What is P(even OR multiple of 5)?',
    answer: frac(12, 20),
    whyNot: '10 and 20 are BOTH even and multiples of 5 — subtract the overlap!',
  },
  {
    rule: 'and_independent',
    prompt: 'P(Tokyo train on time) = 9/10 and P(sunny) = 3/5 (independent). Find P(both).',
    answer: frac(27, 50),
    whyNot: 'Independent events happening together ("and") → multiply the fractions.',
  },
  {
    rule: 'without_replacement',
    prompt: 'A bag has 5 red and 3 blue tokens. Two are drawn without replacement. Find P(both red).',
    answer: frac(5, 14),
    whyNot: 'Without replacement, the second draw has 4 reds out of 7 remaining tokens.',
  },
];

export default function RuleForgeStation({ audioEnabled, onComplete }) {
  const [step, setStep] = useState('concept'); // 'concept' | 'forge'
  const [idx, setIdx] = useState(0);
  const [pickedRule, setPickedRule] = useState(null);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (step === 'concept') {
      narrate(stationConceptNarration(2), audioEnabled);
    }
  }, [step, audioEnabled]);

  if (step === 'concept') {
    return (
      <ConceptCard
        title={STATIONS[2].concept.title}
        paragraphs={STATIONS[2].concept.paragraphs}
        example={STATIONS[2].concept.example}
        onContinue={() => setStep('forge')}
      />
    );
  }

  const ch = CHALLENGES[idx];

  const handleRulePick = (ruleId) => {
    if (ruleId === ch.rule) {
      playChime();
      setPickedRule(ruleId);
      setMsg('Right rule! Now calculate the exact answer below.');
    } else {
      playBuzz();
      setMsg(ch.whyNot);
    }
  };

  return (
    <div className="glass-card" style={{ padding: 24, borderRadius: 20, textAlign: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span className="phase-tag">STATION C · RULE FORGE</span>
        <span style={{ color: '#00e5ff', fontWeight: 800 }}>
          Challenge {idx + 1} of {CHALLENGES.length}
        </span>
      </div>

      <h3 style={{ fontFamily: 'var(--font-display)', color: '#ffd54f', marginBottom: 14 }}>
        {ch.prompt}
      </h3>

      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 10 }}>
        Step 1 — Choose the matching probability rule:
      </p>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 16 }}>
        {RULE_CARDS.map((r) => (
          <button
            key={r.id}
            className={`btn ${pickedRule === r.id ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '8px 14px', fontSize: '0.9rem' }}
            onClick={() => handleRulePick(r.id)}
          >
            {r.label}
          </button>
        ))}
      </div>

      {pickedRule === ch.rule && (
        <div style={{ marginTop: 12 }}>
          <p style={{ color: '#00e5ff', fontSize: '0.9rem', fontWeight: 700, marginBottom: 8 }}>
            Step 2 — Enter the probability:
          </p>
          <FractionPad
            onSubmit={(raw) => {
              const parsed = parseAnswer(raw);
              if (isCorrectProbability(parsed, ch.answer)) {
                playChime();
                if (idx < CHALLENGES.length - 1) {
                  setMsg('Forged! Loading next rule challenge...');
                  setTimeout(() => {
                    setIdx((i) => i + 1);
                    setPickedRule(null);
                    setMsg('');
                  }, 850);
                } else {
                  setMsg('All rules mastered! Practice Phase unlocked!');
                  setTimeout(() => onComplete(), 900);
                }
              } else {
                playBuzz();
                setMsg('Check your arithmetic and try again!');
              }
            }}
          />
        </div>
      )}

      {msg && (
        <p style={{ marginTop: 12, fontWeight: 800, color: pickedRule === ch.rule ? '#00e676' : '#ff8a65' }}>
          {msg}
        </p>
      )}
    </div>
  );
}

