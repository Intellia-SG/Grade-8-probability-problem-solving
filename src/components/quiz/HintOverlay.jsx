import React from 'react';
import { Lightbulb, Eye, BookOpen } from 'lucide-react';
import { MISCONCEPTION_HINTS } from '../../utils/distractors';

export default function HintOverlay({ hint1, hint2, explanation, attemptCount = 0, misconceptionId = null }) {
  if (attemptCount <= 0) return null;

  const targetedHint = misconceptionId && MISCONCEPTION_HINTS[misconceptionId];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
      {attemptCount >= 1 && (
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10,
            padding: '10px 14px',
            borderRadius: 12,
            background: 'rgba(255, 193, 7, 0.12)',
            border: '1px solid rgba(255, 193, 7, 0.35)',
          }}
        >
          <Lightbulb size={18} color="#ffd54f" style={{ flexShrink: 0, marginTop: 2 }} />
          <div style={{ fontSize: '0.9rem', color: '#fff' }}>
            <strong style={{ color: '#ffd54f' }}>Hint 1: </strong>
            {targetedHint || hint1}
          </div>
        </div>
      )}

      {attemptCount >= 2 && hint2 && (
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10,
            padding: '10px 14px',
            borderRadius: 12,
            background: 'rgba(0, 229, 255, 0.12)',
            border: '1px solid rgba(0, 229, 255, 0.35)',
          }}
        >
          <Eye size={18} color="#00e5ff" style={{ flexShrink: 0, marginTop: 2 }} />
          <div style={{ fontSize: '0.9rem', color: '#fff' }}>
            <strong style={{ color: '#00e5ff' }}>Hint 2 (Visual Clue): </strong>
            {hint2}
          </div>
        </div>
      )}

      {attemptCount >= 3 && explanation && (
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10,
            padding: '10px 14px',
            borderRadius: 12,
            background: 'rgba(76, 175, 80, 0.14)',
            border: '1px solid rgba(76, 175, 80, 0.4)',
          }}
        >
          <BookOpen size={18} color="#81c784" style={{ flexShrink: 0, marginTop: 2 }} />
          <div style={{ fontSize: '0.9rem', color: '#fff' }}>
            <strong style={{ color: '#81c784' }}>Worked Solution: </strong>
            {explanation}
          </div>
        </div>
      )}
    </div>
  );
}

