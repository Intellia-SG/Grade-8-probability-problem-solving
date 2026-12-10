import React from 'react';

export default function SampleSpaceGrid({
  rows = 6,
  cols = 6,
  cellLabel = (i, j) => `${i},${j}`,
  selectable = false,
  selected = [],
  onToggle,
  reveal = null, // { target: [[i,j],...], submitted: boolean }
}) {
  const isSelected = (i, j) => selected.some(([r, c]) => r === i && c === j);
  const isTarget = (i, j) => reveal?.target?.some(([r, c]) => r === i && c === j);

  return (
    <div className="sample-grid-wrapper">
      <div className="sample-grid-row">
        <div className="sample-grid-header">+</div>
        {Array.from({ length: cols }, (_, c) => (
          <div key={c} className="sample-grid-header">
            {c + 1}
          </div>
        ))}
      </div>
      {Array.from({ length: rows }, (_, rIdx) => {
        const i = rIdx + 1;
        return (
          <div key={i} className="sample-grid-row">
            <div className="sample-grid-header">{i}</div>
            {Array.from({ length: cols }, (_, cIdx) => {
              const j = cIdx + 1;
              const sel = isSelected(i, j);
              const tgt = isTarget(i, j);
              let cls = 'sample-grid-cell';
              if (reveal?.submitted) {
                if (sel && tgt) cls += ' correct';
                else if (sel && !tgt) cls += ' wrong';
                else if (!sel && tgt) cls += ' missed';
              } else if (sel) {
                cls += ' selected';
              }
              return (
                <button
                  key={j}
                  type="button"
                  className={cls}
                  disabled={!selectable}
                  onClick={() => selectable && onToggle && onToggle(i, j)}
                  aria-label={`Row ${i}, Column ${j}`}
                >
                  {cellLabel(i, j)}
                </button>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

