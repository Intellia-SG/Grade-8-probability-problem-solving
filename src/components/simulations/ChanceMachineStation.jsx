import React, { useState, useMemo, useEffect } from 'react';
import { RotateCcw, ArrowRight, CheckCircle2 } from 'lucide-react';
import ConceptCard from '../shared/ConceptCard';
import Coin from '../shared/Coin';
import Dice from '../shared/Dice';
import Spinner from '../shared/Spinner';
import FrequencyChart from '../shared/FrequencyChart';
import FractionPad from '../shared/FractionPad';
import { STATIONS } from '../../data/stationContent';
import { useSimulation } from '../../hooks/useSimulation';
import { narrate, playSFX, playChime, playBuzz } from '../../utils/audio';
import { stationConceptNarration } from '../../utils/narration';

const ROUNDS = [
  {
    id: 'coin',
    title: 'Round 1: Fair Coin (Heads)',
    prompt: 'In 100 flips, how many Heads do you expect?',
    theoretical: 0.5,
    expected100: 50,
    kind: 'coin',
    trial: () => {
      const face = Math.random() < 0.5 ? 'H' : 'T';
      return { hit: face === 'H', face };
    },
  },
  {
    id: 'dice',
    title: 'Round 2: Fair 6-Sided Dice (Rolling a 6)',
    prompt: 'In 100 rolls, about how many 6s do you expect?',
    theoretical: 1 / 6,
    expected100: 17,
    kind: 'dice',
    trial: () => {
      const val = 1 + Math.floor(Math.random() * 6);
      return { hit: val === 6, val };
    },
  },
  {
    id: 'spinner',
    title: 'Round 3: Golden Spinner (3/8 Gold)',
    prompt: 'In 100 spins, about how many Golds do you expect?',
    theoretical: 3 / 8,
    expected100: 38,
    kind: 'spinner',
    sectors: Array.from({ length: 8 }, (_, i) =>
      i < 3 ? { colour: '#fbbf24', label: 'GOLD' } : { colour: '#4f46e5', label: 'BLUE' }
    ),
    trial: () => {
      const idx = Math.floor(Math.random() * 8);
      return { hit: idx < 3, idx };
    },
  },
  {
    id: 'biased',
    title: 'Round 4: Mystery Spinner (Is it Fair?)',
    prompt: 'Run 1,000 trials! Is this mystery spinner fair (50/50) or biased?',
    theoretical: 0.72,
    expected100: 72,
    kind: 'biased',
    sectors: Array.from({ length: 4 }, (_, i) =>
      i < 2 ? { colour: '#10b981', label: 'WIN' } : { colour: '#6366f1', label: 'MISS' }
    ),
    trial: () => ({ hit: Math.random() < 0.72 }),
  },
];

export default function ChanceMachineStation({ audioEnabled, onComplete, onBigRun }) {
  const [step, setStep] = useState('concept'); // 'concept' | 'try' | 'checkpoint'
  const [roundIdx, setRoundIdx] = useState(0);
  const [prediction, setPrediction] = useState('');
  const [predFeedback, setPredFeedback] = useState('');
  const [biasGuess, setBiasGuess] = useState(null);
  const [checkMsg, setCheckMsg] = useState('');
  const [rotation, setRotation] = useState(0);

  const round = ROUNDS[roundIdx];
  const device = useMemo(() => ({ trial: round.trial }), [round]);
  const sim = useSimulation(device);

  useEffect(() => {
    if (step === 'concept') {
      narrate(stationConceptNarration(0), audioEnabled);
    }
  }, [step, audioEnabled]);

  const handleRun = (count) => {
    if (sim.running) return;
    if (round.kind === 'coin') playSFX('coin');
    else if (round.kind === 'dice') playSFX('dice');
    else {
      playSFX('spin');
      setRotation((r) => r + 360 * 3 + Math.floor(Math.random() * 360));
    }

    sim.run(count, ({ trials }) => {
      if (trials >= 1000 && onBigRun) onBigRun();
    });
  };

  const handleCheckPrediction = () => {
    const val = Number(prediction);
    if (Number.isNaN(val) || prediction === '') return;
    const diff = Math.abs(val - round.expected100);
    if (diff <= 10) {
      playChime();
      setPredFeedback('Sharp prediction, detective! Now run trials to test it.');
    } else {
      setPredFeedback(
        `Hint: Expected ≈ 100 × ${round.theoretical.toFixed(2)} ≈ ${round.expected100}. Run trials to see where it settles!`
      );
    }
  };

  const handleNextRound = () => {
    sim.reset();
    setPrediction('');
    setPredFeedback('');
    setBiasGuess(null);
    if (roundIdx < ROUNDS.length - 1) {
      setRoundIdx((r) => r + 1);
    } else {
      setStep('checkpoint');
    }
  };

  if (step === 'concept') {
    return (
      <ConceptCard
        title={STATIONS[0].concept.title}
        paragraphs={STATIONS[0].concept.paragraphs}
        example={STATIONS[0].concept.example}
        onContinue={() => setStep('try')}
      />
    );
  }

  if (step === 'checkpoint') {
    return (
      <div className="glass-card" style={{ padding: 24, borderRadius: 20, textAlign: 'center' }}>
        <span className="phase-tag">STATION A CHECKPOINT</span>
        <h3 style={{ fontFamily: 'var(--font-display)', color: '#ffd54f', margin: '10px 0' }}>
          A fair 6-sided dice is rolled 300 times. About how many times would you expect a 4?
        </h3>
        <FractionPad
          numberOnly
          onSubmit={(raw) => {
            if (Number(raw) === 50) {
              playChime();
              setCheckMsg('Correct! 300 × 1/6 = 50.');
              setTimeout(() => onComplete(), 900);
            } else {
              playBuzz();
              setCheckMsg('Not quite — multiply 300 × 1/6!');
            }
          }}
        />
        {checkMsg && (
          <p style={{ marginTop: 12, fontWeight: 800, color: checkMsg.startsWith('Correct') ? '#00e676' : '#ff8a65' }}>
            {checkMsg}
          </p>
        )}
      </div>
    );
  }

  const relFreq = sim.trials > 0 ? sim.hits / sim.trials : 0;

  return (
    <div className="glass-card" style={{ padding: 22, borderRadius: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', color: '#ffd54f', margin: 0 }}>
          {round.title}
        </h3>
        <span style={{ fontSize: '0.88rem', color: '#00e5ff', fontWeight: 800 }}>
          Round {roundIdx + 1} of {ROUNDS.length}
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 20, alignItems: 'center' }}>
        {/* Left: Device + Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          {round.kind === 'coin' && (
            <Coin face={sim.lastResult?.face || 'H'} flipping={sim.running} size={100} />
          )}
          {round.kind === 'dice' && (
            <Dice value={sim.lastResult?.val || 6} rolling={sim.running} size={100} />
          )}
          {(round.kind === 'spinner' || round.kind === 'biased') && (
            <Spinner sectors={round.sectors} size={190} rotation={rotation} spinning={sim.running} />
          )}

          {/* Predict / Bias Check */}
          {round.kind !== 'biased' ? (
            <div style={{ width: '100%', textAlign: 'center' }}>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 8 }}>
                {round.prompt}
              </p>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                <input
                  type="number"
                  value={prediction}
                  onChange={(e) => setPrediction(e.target.value)}
                  placeholder="0–100"
                  style={{
                    width: 100,
                    padding: '8px 12px',
                    borderRadius: 10,
                    border: '1px solid rgba(255,255,255,0.25)',
                    background: 'rgba(12,10,42,0.8)',
                    color: '#fff',
                    fontWeight: 700,
                  }}
                />
                <button className="btn btn-secondary" onClick={handleCheckPrediction} style={{ padding: '8px 14px' }}>
                  Predict
                </button>
              </div>
              {predFeedback && (
                <p style={{ fontSize: '0.84rem', color: '#ffd54f', marginTop: 6 }}>{predFeedback}</p>
              )}
            </div>
          ) : (
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 8 }}>
                {round.prompt}
              </p>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                <button
                  className={`btn ${biasGuess === 'fair' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '8px 14px' }}
                  onClick={() => {
                    playBuzz();
                    setBiasGuess('fair');
                  }}
                >
                  Fair (0.50)
                </button>
                <button
                  className={`btn ${biasGuess === 'biased' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '8px 14px' }}
                  onClick={() => {
                    playChime();
                    setBiasGuess('biased');
                  }}
                >
                  Biased! (~0.72)
                </button>
              </div>
              {biasGuess && (
                <p style={{ fontSize: '0.85rem', color: biasGuess === 'biased' ? '#00e676' : '#ff8a65', marginTop: 6 }}>
                  {biasGuess === 'biased'
                    ? 'Spot on! Even though it looks 50/50, 1,000 trials prove it lands on WIN ~72% of the time.'
                    : 'Look at the amber line after 1,000 trials — it settles around 0.72, far from 0.50!'}
                </p>
              )}
            </div>
          )}

          {/* Run Buttons */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
            {[1, 10, 100, 1000].map((n) => (
              <button
                key={n}
                className="btn btn-secondary"
                style={{ padding: '8px 14px', fontSize: '0.9rem' }}
                onClick={() => handleRun(n)}
                disabled={sim.running}
              >
                ×{n.toLocaleString()}
              </button>
            ))}
            <button
              className="btn btn-secondary"
              style={{ padding: '8px 12px' }}
              onClick={sim.reset}
              title="Reset trials"
            >
              <RotateCcw size={16} />
            </button>
          </div>
        </div>

        {/* Right: Live Chart & Tally */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <FrequencyChart
            history={sim.history}
            theoretical={round.theoretical}
            hideTheoretical={round.kind === 'biased' && biasGuess !== 'biased'}
          />

          <div
            style={{
              display: 'flex',
              gap: 16,
              flexWrap: 'wrap',
              justifyContent: 'center',
              background: 'rgba(12,10,42,0.75)',
              padding: '10px 16px',
              borderRadius: 12,
              border: '1px solid rgba(255,255,255,0.14)',
              fontSize: '0.9rem',
              fontWeight: 700,
            }}
          >
            <span>Trials: <strong style={{ color: '#00e5ff' }}>{sim.trials}</strong></span>
            <span>Hits: <strong style={{ color: '#ffd54f' }}>{sim.hits}</strong></span>
            <span>
              Rel. Freq: <strong style={{ color: '#00e676' }}>{relFreq.toFixed(3)} ({(relFreq * 100).toFixed(1)}%)</strong>
            </span>
          </div>

          <button
            className="btn btn-primary"
            onClick={handleNextRound}
            disabled={sim.trials < 10}
            style={{ opacity: sim.trials < 10 ? 0.55 : 1 }}
          >
            <span>{roundIdx < ROUNDS.length - 1 ? 'Next Experiment' : 'Take Station Checkpoint'}</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

