import React, { useState, useEffect } from 'react';
import { Volume2, Check } from 'lucide-react';
import DiagramFor from './DiagramFor';
import HintOverlay from './HintOverlay';
import FractionPad from '../shared/FractionPad';
import SampleSpaceGrid from '../shared/SampleSpaceGrid';
import { format } from '../../utils/fraction';
import { narrate } from '../../utils/audio';
import { questionNarration } from '../../utils/narration';

export default function QuestionRenderer({
  question,
  onAnswer,
  attemptCount = 0,
  numberFormat = 'fraction',
  lastMisconception = null,
}) {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [gridSelected, setGridSelected] = useState([]);
  const [gridSubmitted, setGridSubmitted] = useState(false);

  useEffect(() => {
    setSelectedIdx(null);
    setGridSelected([]);
    setGridSubmitted(false);
  }, [question?.id]);

  if (!question) return null;

  const handleListen = () => {
    narrate(questionNarration(question), true);
  };

  const toggleGridCell = (i, j) => {
    setGridSubmitted(false);
    setGridSelected((prev) => {
      const exists = prev.some(([r, c]) => r === i && c === j);
      return exists ? prev.filter(([r, c]) => !(r === i && c === j)) : [...prev, [i, j]];
    });
  };

  const submitGrid = () => {
    setGridSubmitted(true);
    const target = question.targetCells || [];
    const exact =
      gridSelected.length === target.length &&
      target.every(([ti, tj]) => gridSelected.some(([si, sj]) => si === ti && sj === tj));
    onAnswer({ kind: 'grid', isCorrect: exact, simplified: true });
  };

  const renderOptionLabel = (opt) => {
    if (typeof opt === 'object' && opt !== null && 'n' in opt && 'd' in opt) {
      return format(opt, numberFormat);
    }
    return String(opt);
  };

  return (
    <div className={`question-renderer-card glass-card ${attemptCount > 0 ? 'animate-shake' : ''}`}>
      <div className="question-top-bar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="question-type-badge">
          <span>
            {question.type?.toUpperCase().replace(/_/g, ' ')} ·{' '}
            {question.difficulty === 1 ? 'Easy' : question.difficulty === 2 ? 'Medium' : 'Hard'}
          </span>
        </div>

        <button
          className="listen-btn"
          onClick={handleListen}
          title="Listen to question narration"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 999,
            padding: '4px 12px',
            color: '#ffd54f',
            cursor: 'pointer',
            fontSize: '0.85rem',
            fontWeight: 700,
          }}
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      <h3 className="question-text-title">{question.questionText}</h3>

      {/* Interactive Grid Tap */}
      {question.format === 'grid_tap' ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <SampleSpaceGrid
            rows={6}
            cols={6}
            cellLabel={(i, j) => `${i},${j}`}
            selectable
            selected={gridSelected}
            onToggle={toggleGridCell}
            reveal={{ target: question.targetCells || [], submitted: gridSubmitted }}
          />
          <button className="btn btn-primary" onClick={submitGrid}>
            <Check size={16} />
            <span>Submit Grid ({gridSelected.length} selected)</span>
          </button>
        </div>
      ) : (
        <>
          {question.visual && question.visual.kind !== 'none' && (
            <div className="question-visual-scaffold">
              <DiagramFor
                visual={question.visual}
                numberFormat={numberFormat}
                showHighlight={attemptCount >= 2}
              />
            </div>
          )}

          {question.format === 'fraction_pad' ? (
            <FractionPad onSubmit={(raw) => onAnswer({ kind: 'pad', raw })} />
          ) : question.format === 'number_pad' ? (
            <FractionPad numberOnly onSubmit={(raw) => onAnswer({ kind: 'number', raw })} />
          ) : (
            <div className="mcq-options-grid">
              {(question.options || []).map((opt, idx) => (
                <button
                  key={idx}
                  className={`mcq-option-btn ${selectedIdx === idx ? 'selected' : ''}`}
                  onClick={() => {
                    setSelectedIdx(idx);
                    onAnswer({ kind: 'mcq', option: opt });
                  }}
                >
                  <span className="option-letter">{String.fromCharCode(65 + idx)}.</span>
                  <span className="option-text">{renderOptionLabel(opt)}</span>
                </button>
              ))}
            </div>
          )}
        </>
      )}

      <HintOverlay
        hint1={question.hint1}
        hint2={question.hint2}
        explanation={question.explanation}
        attemptCount={attemptCount}
        misconceptionId={lastMisconception}
      />
    </div>
  );
}

