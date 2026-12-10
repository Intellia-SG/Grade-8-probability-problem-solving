import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, CheckCircle, Lock } from 'lucide-react';
import { STATIONS } from '../../data/stationContent';
import ChanceMachineStation from '../simulations/ChanceMachineStation';
import OutcomeMapperStation from '../simulations/OutcomeMapperStation';
import RuleForgeStation from '../simulations/RuleForgeStation';
import Mascot from '../Mascot';
import { playClick } from '../../utils/audio';

export default function SimulatePhase({
  onNext,
  audioEnabled,
  completedStations = [false, false, false],
  setCompletedStations,
  onSimulationsComplete,
  onBigRun,
}) {
  const [stationIdx, setStationIdx] = useState(0);

  const handleStationComplete = (index) => {
    const updated = [...completedStations];
    updated[index] = true;
    if (setCompletedStations) setCompletedStations(updated);

    if (index < 2) {
      setStationIdx(index + 1);
    } else {
      try {
        confetti({ particleCount: 80, spread: 80, origin: { y: 0.5 } });
      } catch (e) {}
      if (onSimulationsComplete) onSimulationsComplete();
    }
  };

  const allDone = completedStations.every(Boolean);

  return (
    <div className="phase-container simulate-phase-curious">
      <div className="glass-card simulate-main-card">
        {/* Phase Header */}
        <div className="simulate-phase-top-bar">
          <div className="simulate-title-group">
            <span className="phase-tag">PHASE 3 — SIMULATE</span>
            <h2 className="simulate-main-title">The Detective Lab</h2>
            <p className="simulate-tagline">
              Complete all 3 Concrete → Pictorial → Abstract stations to unlock the 10-World Practice Tour!
            </p>
          </div>

          {/* 3 Stations Hub Tabs */}
          <div className="simulate-stations-hub">
            {STATIONS.map((st, i) => {
              const isActive = i === stationIdx;
              const isDone = completedStations[i];
              return (
                <div
                  key={st.id}
                  className={`station-hub-card ${isActive ? 'is-active-station' : ''} ${isDone ? 'is-station-done' : ''}`}
                  onClick={() => {
                    playClick();
                    setStationIdx(i);
                  }}
                >
                  <div className="station-card-icon-row">
                    <span className="station-icon-badge">{st.icon}</span>
                    <span className="station-tag-label">{st.tag}</span>
                    {isDone && <CheckCircle size={16} className="done-check-icon" />}
                  </div>
                  <h4 className="station-hub-name">{st.name}</h4>
                  <p className="station-hub-desc">{st.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Station Stage */}
        <div className="simulation-active-stage">
          {stationIdx === 0 && (
            <ChanceMachineStation
              audioEnabled={audioEnabled}
              onComplete={() => handleStationComplete(0)}
              onBigRun={onBigRun}
            />
          )}
          {stationIdx === 1 && (
            <OutcomeMapperStation
              audioEnabled={audioEnabled}
              onComplete={() => handleStationComplete(1)}
            />
          )}
          {stationIdx === 2 && (
            <RuleForgeStation
              audioEnabled={audioEnabled}
              onComplete={() => handleStationComplete(2)}
            />
          )}
        </div>

        {/* Bottom Practice Navigation Bar */}
        <div
          className="simulation-bottom-bar glass-card"
          style={{
            marginTop: 24,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Mascot mood={allDone ? 'celebrating' : 'encouraging'} size="small" />
            <div>
              <h4 style={{ color: '#ffd54f', margin: 0 }}>
                {allDone
                  ? 'All 3 Stations Completed! Practice Unlocked 🎓'
                  : `Station ${stationIdx + 1} of 3: ${STATIONS[stationIdx]?.name}`}
              </h4>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                {allDone
                  ? 'You earned the Lab Scientist badge! Enter Practice whenever you are ready.'
                  : `${completedStations.filter(Boolean).length}/3 Stations completed. Complete all 3 to unlock Practice.`}
              </p>
            </div>
          </div>

          <button
            className="btn btn-primary"
            onClick={onNext}
            disabled={!allDone}
            style={{ minWidth: 210, opacity: allDone ? 1 : 0.5, cursor: allDone ? 'pointer' : 'not-allowed' }}
          >
            {!allDone && <Lock size={16} />}
            <span>{allDone ? 'Enter Practice Phase' : 'Complete All 3 Stations'}</span>
            {allDone && <ArrowRight size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}

