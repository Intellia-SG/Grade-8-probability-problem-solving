import React from 'react';

export default function TwoWayTable({ rowLabels = [], colLabels = [], cells = [[0, 0], [0, 0]], highlight = null }) {
  const rowTotals = cells.map((r) => r.reduce((a, b) => a + b, 0));
  const colTotals = colLabels.map((_, cIdx) => cells.reduce((sum, r) => sum + (r[cIdx] || 0), 0));
  const grandTotal = rowTotals.reduce((a, b) => a + b, 0);

  return (
    <div className="two-way-table-wrap">
      <table className="two-way-table">
        <thead>
          <tr>
            <th>Category</th>
            {colLabels.map((c, idx) => (
              <th key={idx}>{c}</th>
            ))}
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {rowLabels.map((rLabel, rIdx) => (
            <tr key={rIdx}>
              <th>{rLabel}</th>
              {colLabels.map((_, cIdx) => {
                const isHl = highlight && highlight[0] === rIdx && highlight[1] === cIdx;
                return (
                  <td key={cIdx} className={isHl ? 'highlighted-cell' : ''}>
                    {cells[rIdx]?.[cIdx] ?? 0}
                  </td>
                );
              })}
              <td className="total-cell">{rowTotals[rIdx]}</td>
            </tr>
          ))}
          <tr>
            <th>Total</th>
            {colTotals.map((t, idx) => (
              <td key={idx} className="total-cell">
                {t}
              </td>
            ))}
            <td className="total-cell" style={{ color: '#ffd54f' }}>
              {grandTotal}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

