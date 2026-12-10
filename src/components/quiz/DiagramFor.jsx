import React from 'react';
import MarbleBag from '../shared/MarbleBag';
import Spinner from '../shared/Spinner';
import TreeDiagram from '../shared/TreeDiagram';
import SampleSpaceGrid from '../shared/SampleSpaceGrid';
import TwoWayTable from '../shared/TwoWayTable';
import VennDiagram from '../shared/VennDiagram';
import ProbabilityScale from '../shared/ProbabilityScale';

export default function DiagramFor({ visual, numberFormat = 'fraction', showHighlight = false }) {
  if (!visual || visual.kind === 'none') return null;

  switch (visual.kind) {
    case 'bag':
      return <MarbleBag counts={visual.counts} />;
    case 'spinner':
      return <Spinner sectors={visual.sectors} size={190} />;
    case 'tree':
      return (
        <TreeDiagram
          stages={visual.stages}
          numberFormat={numberFormat}
          highlight={showHighlight ? visual.highlight : null}
        />
      );
    case 'grid':
      return (
        <SampleSpaceGrid
          rows={visual.rows || 6}
          cols={visual.cols || 6}
          cellLabel={(i, j) => `${i},${j}`}
          selectable={false}
          selected={showHighlight ? visual.target || [] : []}
        />
      );
    case 'table':
      return (
        <TwoWayTable
          rowLabels={visual.rowLabels}
          colLabels={visual.colLabels}
          cells={visual.cells}
          highlight={showHighlight ? visual.highlight : null}
        />
      );
    case 'venn':
      return (
        <VennDiagram
          labels={visual.labels}
          onlyA={visual.onlyA}
          onlyB={visual.onlyB}
          both={visual.both}
          neither={visual.neither}
          highlight={showHighlight ? visual.highlight : null}
        />
      );
    case 'scale':
      return <ProbabilityScale value={visual.value} numberFormat={numberFormat} />;
    case 'tally':
      return (
        <div
          style={{
            display: 'flex',
            gap: 12,
            flexWrap: 'wrap',
            justifyContent: 'center',
            padding: '10px 16px',
            borderRadius: 14,
            background: 'rgba(12,10,42,0.75)',
            border: '1px solid rgba(255,255,255,0.16)',
          }}
        >
          <span>
            Total Trials: <strong style={{ color: '#00e5ff' }}>{visual.trials}</strong>
          </span>
          {Object.entries(visual.outcomes || {}).map(([k, v]) => (
            <span key={k}>
              {k}: <strong style={{ color: '#ffd54f' }}>{v}</strong>
            </span>
          ))}
        </div>
      );
    default:
      return null;
  }
}

