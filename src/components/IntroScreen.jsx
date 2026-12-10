import React from 'react';

const PHASE_CARDS = [
  {
    id: 'wonder',
    emoji: '🤔',
    title: 'Wonder',
    subtitle: 'The Golden Spinner Mystery!',
  },
  {
    id: 'story',
    emoji: '📖',
    title: 'Story',
    subtitle: 'Global Chance Detectives',
  },
  {
    id: 'simulate',
    emoji: '🧪',
    title: 'Simulate',
    subtitle: '3 Station Detective Lab',
  },
  {
    id: 'practice',
    emoji: '🎮',
    title: 'Practice',
    subtitle: '100 Random Challenges',
  },
  {
    id: 'reflect',
    emoji: '📓',
    title: 'Reflect',
    subtitle: 'Badges & Game Design',
  },
];

export default function IntroScreen({ onStart, onSelectPhase, simulateComplete = false }) {
  return (
    <div className="intro-screen-layout">
      {/* Top Grade Pill */}
      <div className="grade-badge-pill">
        <span>✨ Grade 8 Math • Probability Problem Solving</span>
      </div>

      {/* Main Title & Subtitle */}
      <h1 className="hero-main-title">ChanceQuest — The Golden Spinner Mystery</h1>
      <h2 className="hero-subtitle">Predict, Simulate &amp; Prove with Probability!</h2>

      {/* Intro Description Box */}
      <div className="hero-description-box">
        <p>
          Every game has a secret — let&apos;s find it! Join the Global Chance Detectives to test claims with 1,000-trial simulations, map sample spaces with tree &amp; Venn diagrams, and solve ten festival mysteries around the world. 🎲🌍
        </p>
      </div>

      {/* 5 Phase Cards Row */}
      <div className="phase-cards-row">
        {PHASE_CARDS.map((card) => {
          const isLocked = card.id === 'practice' && !simulateComplete;
          return (
            <div
              key={card.id}
              className="home-phase-card"
              style={{ opacity: isLocked ? 0.65 : 1, cursor: isLocked ? 'not-allowed' : 'pointer' }}
              title={isLocked ? 'Complete all 3 Simulation stations first!' : `Open ${card.title}`}
              onClick={() => {
                if (isLocked) return;
                if (onSelectPhase) onSelectPhase(card.id);
                else onStart();
              }}
            >
              <div className="phase-card-emoji">{card.emoji}</div>
              <h3 className="phase-card-title">{card.title}</h3>
              <span className="phase-card-subtitle">{card.subtitle}</span>
            </div>
          );
        })}
      </div>

      {/* Main CTA Button */}
      <button className="btn-begin-journey" onClick={onStart}>
        <span className="rocket-icon">🚀</span>
        <span>Begin Your Investigation!</span>
      </button>

      {/* Bottom Feature Tags */}
      <div className="bottom-feature-tags">
        <div className="feature-tag-pill">
          <span>🎯 100 Random Questions</span>
        </div>
        <div className="feature-tag-pill">
          <span>🎲 Live 1,000-Trial Lab</span>
        </div>
        <div className="feature-tag-pill">
          <span>🏆 8 Badges &amp; XP Streak</span>
        </div>
      </div>
    </div>
  );
}

