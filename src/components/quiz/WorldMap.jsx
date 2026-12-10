import React from 'react';
import { Star, Lock, MapPin, RotateCcw } from 'lucide-react';
import { WORLDS } from '../../data/worlds';
import { calcStars, canUnlockWorld, hasBonusCase } from '../../utils/scoring';

export default function WorldMap({ worldScores = [], currentWorld = 0, onSelectWorld, onRetryWorld }) {
  return (
    <div className="world-map-wrapper">
      <div className="world-map-header">
        <MapPin size={20} color="#00e5ff" />
        <h3>Festival World Tour (10 Worlds · 100 Random Questions)</h3>
      </div>

      <div className="world-scroll-container">
        {WORLDS.map((world, idx) => {
          const score = worldScores[idx];
          const stars = score !== null ? calcStars(score) : 0;
          const isUnlocked = idx === 0 || canUnlockWorld(worldScores[idx - 1]);
          const isActive = idx === currentWorld;
          const bonus = hasBonusCase(score);

          return (
            <div
              key={world.id}
              className={`world-card-chip ${isActive ? 'active-world' : ''} ${isUnlocked ? 'unlocked' : 'locked'}`}
              onClick={() => isUnlocked && onSelectWorld(idx)}
              title={
                isUnlocked
                  ? `World ${idx + 1}: ${world.landmark}`
                  : 'Pass previous world with ≥6/10 to unlock'
              }
            >
              <div className="world-num-badge" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>{world.flag} World {idx + 1}</span>
                {score !== null && onRetryWorld && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRetryWorld(idx);
                    }}
                    title="Retry with brand-new random questions"
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: '#00e5ff',
                      cursor: 'pointer',
                      padding: 2,
                    }}
                  >
                    <RotateCcw size={12} />
                  </button>
                )}
              </div>

              <div className="world-landmark-title">{world.landmark}</div>
              <div className="world-country-name">
                {world.city}, {world.country}
              </div>

              {isUnlocked ? (
                <div className="world-stars-row">
                  {Array.from({ length: 3 }).map((_, s) => (
                    <Star
                      key={s}
                      size={14}
                      className={s < stars ? 'star-filled' : 'star-empty'}
                    />
                  ))}
                  {score !== null && (
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, marginLeft: 4, color: '#ffd54f' }}>
                      {score}/10
                    </span>
                  )}
                  {bonus && (
                    <span style={{ fontSize: '0.7rem', marginLeft: 4, color: '#00e676', fontWeight: 800 }}>
                      ★Bonus
                    </span>
                  )}
                </div>
              ) : (
                <div className="world-lock-icon" style={{ marginTop: 4 }}>
                  <Lock size={15} color="rgba(255,255,255,0.4)" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

