import React from 'react';
import { Lock, Volume2, VolumeX } from 'lucide-react';

const JOURNEY_ITEMS = [
  { id: 'wonder', icon: '🔍', label: 'Wonder' },
  { id: 'story', icon: '📖', label: 'Story' },
  { id: 'simulate', icon: '🧪', label: 'Simulate' },
  { id: 'practice', icon: '🎮', label: 'Practice' },
  { id: 'reflect', icon: '📓', label: 'Reflect' },
];

export default function JourneyBar({
  currentPhase,
  onSelectPhase,
  completedPhases = {},
  audioEnabled = true,
  onToggleAudio,
}) {
  if (currentPhase === 'intro') return null;

  const getStepStatus = (phaseId, index) => {
    if (currentPhase === phaseId) return 'active';
    if (completedPhases[phaseId]) return 'completed';
    const currentIndex = JOURNEY_ITEMS.findIndex((item) => item.id === currentPhase);
    if (index < currentIndex) return 'completed';
    return 'available';
  };

  return (
    <nav className="journey-bar" aria-label="Lesson Progress">
      {JOURNEY_ITEMS.map((item, index) => {
        const status = getStepStatus(item.id, index);
        const isLocked = item.id === 'practice' && !completedPhases.simulate;
        const isConnectorFilled =
          index > 0 && getStepStatus(JOURNEY_ITEMS[index - 1].id, index - 1) === 'completed';

        return (
          <React.Fragment key={item.id}>
            {index > 0 && (
              <div className={`journey-connector ${isConnectorFilled ? 'filled' : ''}`} />
            )}
            <div
              className={`journey-step ${status} ${isLocked ? 'locked' : ''}`}
              onClick={() => !isLocked && onSelectPhase(item.id)}
              style={{
                cursor: isLocked ? 'not-allowed' : 'pointer',
                opacity: isLocked ? 0.55 : 1,
              }}
              title={
                isLocked
                  ? 'Complete all 3 Simulation stations to unlock Practice'
                  : `Switch to ${item.label}`
              }
              role="button"
              tabIndex={isLocked ? -1 : 0}
              aria-disabled={isLocked}
              onKeyDown={(e) => {
                if (!isLocked && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onSelectPhase(item.id);
                }
              }}
            >
              <div className="journey-step-dot">
                {isLocked ? <Lock size={13} /> : status === 'completed' ? '✓' : item.icon}
              </div>
              <span className="journey-step-label">{item.label}</span>
            </div>
          </React.Fragment>
        );
      })}

      {onToggleAudio && (
        <button
          type="button"
          className="journey-audio-btn"
          onClick={onToggleAudio}
          title={audioEnabled ? 'Mute Voice Audio' : 'Enable Voice Audio'}
          aria-label={audioEnabled ? 'Mute Voice Audio' : 'Enable Voice Audio'}
        >
          {audioEnabled ? (
            <Volume2 size={18} color="#ffd54f" />
          ) : (
            <VolumeX size={18} color="#ff6b6b" />
          )}
        </button>
      )}
    </nav>
  );
}

