import React, { useState, useEffect } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import ConceptCard from '../shared/ConceptCard';
import SampleSpaceGrid from '../shared/SampleSpaceGrid';
import TreeDiagram from '../shared/TreeDiagram';
import VennDiagram from '../shared/VennDiagram';
import FractionPad from '../shared/FractionPad';
import { STATIONS } from '../../data/stationContent';
import { frac } from '../../utils/fraction';
import { narrate, playChime, playBuzz } from '../../utils/audio';
import { stationConceptNarration } from '../../utils/narration';
import { parseAnswer, isCorrectProbability } from '../../utils/answerCheck';

export default function OutcomeMapperStation({ audioEnabled, onComplete }) {
  const [step, setStep] = useState('concept'); // 'concept' | 'round1' | 'round2' | 'round3' | 'checkpoint'
  const [selectedCells, setSelectedCells] = useState([]);
  const [gridSubmitted, setGridSubmitted] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (step === 'concept') {
      narrate(stationConceptNarration(1), audioEnabled);
    }
  }, [step, audioEnabled]);

  const toggleCell = (i, j) => {
    setGridSubmitted(false);
    setMsg('');
    setSelectedCells((prev) => {
      const exists = prev.some(([r, c]) => r === i && c === j);
      return exists ? prev.filter(([r, c]) => !(r === i && c === j)) : [...prev, [i, j]];
    });
  };

  if (step === 'concept') {
    return (
      <ConceptCard
        title={STATIONS[1].concept.title}
        paragraphs={STATIONS[1].concept.paragraphs}
        example={STATIONS[1].concept.example}
        onContinue={() => setStep('round1')}
      />
    );
  }

  if (step === 'round1') {
    // Two-coin tree diagram round
    return (
      <div className="glass-card" style={{ padding: 22, borderRadius: 20, textAlign: 'center' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', color: '#ffd54f', margin: '0 0 8px' }}>
          Round 1: Two-Coin Tree Diagram
        </h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 12 }}>
          Two fair coins are tossed. The tree highlights &quot;at least one Heads&quot;. What is P(at least one Heads)?
        </p>
        <TreeDiagram
          stages={[
            { label: 'Heads', p: frac(1, 2) },
            { label: 'Heads', p: frac(1, 2) },
          ]}
          highlight="at_least_one"
        />
        <div style={{ marginTop: 14 }}>
          <FractionPad
            onSubmit={(raw) => {
              const parsed = parseAnswer(raw);
              if (isCorrectProbability(parsed, frac(3, 4))) {
                playChime();
                setMsg('Spot on! 3 out of 4 branches have at least one Heads.');
                setTimeout(() => {
                  setMsg('');
                  setStep('round2');
                }, 900);
              } else {
                playBuzz();
                setMsg('Count the 3 highlighted amber branches out of 4 total branches.');
              }
            }}
          />
        </div>
        {msg && <p style={{ marginTop: 10, fontWeight: 800, color: '#ffd54f' }}>{msg}</p>}
      </div>
    );
  }

  if (step === 'round2') {
    // 6x6 Two-dice grid: sum is 8
    const target = [
      [2, 6],
      [3, 5],
      [4, 4],
      [5, 3],
      [6, 2],
    ];
    const checkGrid = () => {
      setGridSubmitted(true);
      const exact =
        selectedCells.length === target.length &&
        target.every(([ti, tj]) => selectedCells.some(([si, sj]) => si === ti && sj === tj));
      if (exact) {
        playChime();
        setMsg('All 5 outcomes found! P(sum = 8) = 5/36.');
      } else {
        playBuzz();
        setMsg(`You selected ${selectedCells.length}. Look for pairs that add up to 8 (there are 5).`);
      }
    };

    const isAllRight =
      gridSubmitted &&
      selectedCells.length === target.length &&
      target.every(([ti, tj]) => selectedCells.some(([si, sj]) => si === ti && sj === tj));

    return (
      <div className="glass-card" style={{ padding: 22, borderRadius: 20, textAlign: 'center' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', color: '#ffd54f', margin: '0 0 8px' }}>
          Round 2: Two-Dice 6×6 Sample Space Grid
        </h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 12 }}>
          Tap every pair in the 6×6 grid where <strong>the sum is 8</strong>. Selected: {selectedCells.length}
        </p>

        <SampleSpaceGrid
          rows={6}
          cols={6}
          cellLabel={(i, j) => i + j}
          selectable
          selected={selectedCells}
          onToggle={toggleCell}
          reveal={{ target, submitted: gridSubmitted }}
        />

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 14 }}>
          <button className="btn btn-secondary" onClick={checkGrid}>
            <Check size={16} />
            <span>Check Grid</span>
          </button>
          {isAllRight && (
            <button
              className="btn btn-primary"
              onClick={() => {
                setMsg('');
                setStep('round3');
              }}
            >
              <span>Next: Venn Diagram</span>
              <ArrowRight size={16} />
            </button>
          )}
        </div>
        {msg && <p style={{ marginTop: 10, fontWeight: 800, color: '#ffd54f' }}>{msg}</p>}
      </div>
    );
  }

  if (step === 'round3') {
    return (
      <div className="glass-card" style={{ padding: 22, borderRadius: 20, textAlign: 'center' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', color: '#ffd54f', margin: '0 0 8px' }}>
          Round 3: Venn Diagram Overlap
        </h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 12 }}>
          Out of 30 visitors, what is P(joined BOTH Chess and Coding)?
        </p>
        <VennDiagram
          labels={['Chess', 'Coding']}
          onlyA={10}
          onlyB={8}
          both={6}
          neither={6}
          highlight="both"
        />
        <div style={{ marginTop: 14 }}>
          <FractionPad
            onSubmit={(raw) => {
              const parsed = parseAnswer(raw);
              if (isCorrectProbability(parsed, frac(6, 30))) {
                playChime();
                setMsg('Correct! 6/30 = 1/5.');
                setTimeout(() => {
                  setMsg('');
                  setStep('checkpoint');
                }, 900);
              } else {
                playBuzz();
                setMsg('Look at the middle overlap (6) out of 30 total visitors.');
              }
            }}
          />
        </div>
        {msg && <p style={{ marginTop: 10, fontWeight: 800, color: '#ffd54f' }}>{msg}</p>}
      </div>
    );
  }

  // Checkpoint
  return (
    <div className="glass-card" style={{ padding: 24, borderRadius: 20, textAlign: 'center' }}>
      <span className="phase-tag">STATION B CHECKPOINT</span>
      <h3 style={{ fontFamily: 'var(--font-display)', color: '#ffd54f', margin: '10px 0' }}>
        Two fair 6-sided dice are rolled. What is the probability the sum is 10?
      </h3>
      <FractionPad
        onSubmit={(raw) => {
          const parsed = parseAnswer(raw);
          if (isCorrectProbability(parsed, frac(3, 36))) {
            playChime();
            setMsg('Case solved! (4,6), (5,5), (6,4) → 3/36 = 1/12.');
            setTimeout(() => onComplete(), 900);
          } else {
            playBuzz();
            setMsg('List pairs that add to 10: (4,6), (5,5), (6,4). That is 3 out of 36.');
          }
        }}
      />
      {msg && <p style={{ marginTop: 10, fontWeight: 800, color: '#ffd54f' }}>{msg}</p>}
    </div>
  );
}

