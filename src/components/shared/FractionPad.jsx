import React, { useState } from 'react';
import { Delete, Check } from 'lucide-react';
import { parseAnswer, isOverOne } from '../../utils/answerCheck.js';

export default function FractionPad({ onSubmit, allowModes = ['fraction', 'decimal', 'percent'], numberOnly = false }) {
  const [mode, setMode] = useState(numberOnly ? 'decimal' : 'fraction');
  const [num, setNum] = useState('');
  const [den, setDen] = useState('');
  const [activeField, setActiveField] = useState('num');
  const [singleVal, setSingleVal] = useState('');
  const [warn, setWarn] = useState('');

  const handleDigit = (d) => {
    setWarn('');
    if (mode === 'fraction' && !numberOnly) {
      if (activeField === 'num') {
        if (num.length < 4) setNum((p) => p + d);
      } else {
        if (den.length < 4) setDen((p) => p + d);
      }
    } else {
      if (d === '.' && singleVal.includes('.')) return;
      if (singleVal.length < 8) setSingleVal((p) => p + d);
    }
  };

  const handleBackspace = () => {
    setWarn('');
    if (mode === 'fraction' && !numberOnly) {
      if (activeField === 'num') setNum((p) => p.slice(0, -1));
      else setDen((p) => p.slice(0, -1));
    } else {
      setSingleVal((p) => p.slice(0, -1));
    }
  };

  const handleSubmit = () => {
    let raw = '';
    if (mode === 'fraction' && !numberOnly) {
      if (!num || !den) {
        setWarn('Enter both numerator and denominator.');
        return;
      }
      if (Number(den) === 0) {
        setWarn('Denominator cannot be 0.');
        return;
      }
      raw = `${num}/${den}`;
    } else if (mode === 'percent' && !numberOnly) {
      if (!singleVal) return;
      raw = `${singleVal}%`;
    } else {
      if (!singleVal) return;
      raw = singleVal;
    }

    if (!numberOnly) {
      const parsed = parseAnswer(raw);
      if (isOverOne(parsed)) {
        setWarn("A probability can't be more than 1!");
        return;
      }
    }

    onSubmit(raw);
    setNum('');
    setDen('');
    setSingleVal('');
    setActiveField('num');
  };

  return (
    <div className="fraction-pad-card">
      {!numberOnly && allowModes.length > 1 && (
        <div className="format-toggle-group">
          {allowModes.map((m) => (
            <button
              key={m}
              type="button"
              className={`format-toggle-btn ${mode === m ? 'active' : ''}`}
              onClick={() => {
                setMode(m);
                setWarn('');
              }}
            >
              {m === 'fraction' ? 'Fraction' : m === 'decimal' ? 'Decimal' : '%'}
            </button>
          ))}
        </div>
      )}

      {mode === 'fraction' && !numberOnly ? (
        <div style={{ textAlign: 'center' }}>
          <button
            type="button"
            className={`fraction-field-btn ${activeField === 'num' ? 'active' : ''}`}
            onClick={() => setActiveField('num')}
            aria-label="Numerator"
          >
            {num || '?'}
          </button>
          <div className="fraction-bar-line" />
          <button
            type="button"
            className={`fraction-field-btn ${activeField === 'den' ? 'active' : ''}`}
            onClick={() => setActiveField('den')}
            aria-label="Denominator"
          >
            {den || '?'}
          </button>
        </div>
      ) : (
        <div className="fraction-display-box">
          <div
            className="fraction-field-btn active"
            style={{ minWidth: 140, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            {singleVal || '0'}
            {mode === 'percent' && !numberOnly ? '%' : ''}
          </div>
        </div>
      )}

      {warn && (
        <p style={{ margin: 0, color: '#ff8a65', fontSize: '0.85rem', fontWeight: 700, textAlign: 'center' }}>
          {warn}
        </p>
      )}

      <div className="keypad-grid-3">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
          <button key={d} type="button" className="keypad-btn" onClick={() => handleDigit(d)}>
            {d}
          </button>
        ))}
        <button
          type="button"
          className="keypad-btn"
          onClick={() =>
            mode === 'fraction' && !numberOnly
              ? setActiveField((f) => (f === 'num' ? 'den' : 'num'))
              : handleDigit('.')
          }
        >
          {mode === 'fraction' && !numberOnly ? '⇅' : '.'}
        </button>
        <button type="button" className="keypad-btn" onClick={() => handleDigit('0')}>
          0
        </button>
        <button type="button" className="keypad-btn" onClick={handleBackspace} aria-label="Backspace">
          <Delete size={18} style={{ margin: '0 auto' }} />
        </button>
      </div>

      <button type="button" className="btn btn-primary" onClick={handleSubmit} style={{ width: '100%' }}>
        <Check size={18} />
        <span>Submit Answer</span>
      </button>
    </div>
  );
}

