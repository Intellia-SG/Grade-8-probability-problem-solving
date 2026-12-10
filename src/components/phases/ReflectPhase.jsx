import React, { useState, useEffect, useMemo } from 'react';
import { Sparkles, CheckCircle2, RotateCcw } from 'lucide-react';
import Mascot from '../Mascot';
import QuestionRenderer from '../quiz/QuestionRenderer';
import { BADGES } from '../../utils/badgeEngine';
import { getDetectiveRank, calcTotalStars } from '../../utils/scoring';
import { reflectNarration } from '../../utils/narration';
import { narrate, playChime, playBuzz } from '../../utils/audio';
import { createRng, freshSeed } from '../../utils/rng';
import { complementQ } from '../../generators/complement';
import { treeIndependent } from '../../generators/treeIndependent';
import { venn } from '../../generators/venn';
import { parseAnswer, isCorrectProbability } from '../../utils/answerCheck';
import { eq } from '../../utils/fraction';

export default function ReflectPhase({
  onRestart,
  audioEnabled,
  xp,
  worldScores = [],
  unlockedBadges = [],
  numberFormat = 'fraction',
  onCompleteReflect,
}) {
  const [reflectionText, setReflectionText] = useState('');
  const [saved, setSaved] = useState(false);
  const [ticketIdx, setTicketIdx] = useState(0);
  const [ticketCorrect, setTicketCorrect] = useState(0);
  const [ticketDone, setTicketDone] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const exitTicket = useMemo(() => {
    const rng = createRng(freshSeed());
    return [
      complementQ({ rng, difficulty: 2, world: 1 }),
      treeIndependent({ rng, difficulty: 2, world: 3 }),
      venn({ rng, difficulty: 2, world: 6 }),
    ];
  }, []);

  useEffect(() => {
    narrate(reflectNarration(), audioEnabled);
  }, [audioEnabled]);

  const handleSaveJournal = () => {
    playChime();
    setSaved(true);
    if (onCompleteReflect) onCompleteReflect();
  };

  const handleTicketAnswer = (payload) => {
    const q = exitTicket[ticketIdx];
    let ok = false;
    if (payload.kind === 'pad') {
      ok = isCorrectProbability(parseAnswer(payload.raw), q.correct);
    } else if (payload.kind === 'mcq') {
      ok = Boolean(payload.option?.isCorrect) || eq(payload.option, q.correct);
    }
    if (ok) {
      playChime();
      setTicketCorrect((c) => c + 1);
      setAttempt(0);
      if (ticketIdx < exitTicket.length - 1) {
        setTicketIdx((i) => i + 1);
      } else {
        setTicketDone(true);
      }
    } else {
      playBuzz();
      if (attempt >= 2) {
        setAttempt(0);
        if (ticketIdx < exitTicket.length - 1) setTicketIdx((i) => i + 1);
        else setTicketDone(true);
      } else {
        setAttempt((a) => a + 1);
      }
    }
  };

  const totalStars = calcTotalStars(worldScores);
  const rank = getDetectiveRank(xp);

  return (
    <div className="phase-container reflect-phase">
      <div className="glass-card phase-card">
        <div className="phase-header">
          <div>
            <span className="phase-tag">PHASE 5 — REFLECT</span>
            <h2>Exit Ticket &amp; Case Closure</h2>
          </div>
          <span style={{ color: '#ffd54f', fontWeight: 800 }}>
            Global Chance Detective 🕵️
          </span>
        </div>

        {/* 3-Question Random Exit Ticket */}
        {!ticketDone ? (
          <div style={{ marginBottom: 24 }}>
            <div style={{ color: '#00e5ff', fontWeight: 800, marginBottom: 8 }}>
              Exit Ticket ({ticketIdx + 1} of 3):
            </div>
            <QuestionRenderer
              question={exitTicket[ticketIdx]}
              onAnswer={handleTicketAnswer}
              attemptCount={attempt}
              numberFormat={numberFormat}
            />
          </div>
        ) : (
          <div
            style={{
              marginBottom: 20,
              padding: '12px 18px',
              borderRadius: 14,
              background: 'rgba(0, 230, 118, 0.14)',
              border: '1px solid #00e676',
              color: '#00e676',
              fontWeight: 800,
              textAlign: 'center',
            }}
          >
            ✅ Exit Ticket Complete! Score: {ticketCorrect} / 3
          </div>
        )}

        {/* Certificate Card */}
        <div className="completion-certificate-card glass-card">
          <div className="cert-header">
            <Mascot mood="celebrating" size="large" />
            <div>
              <span className="phase-tag" style={{ background: 'rgba(255,193,7,0.2)', color: '#ffd54f' }}>
                {rank}
              </span>
              <h1 className="cert-title">Global Chance Detective!</h1>
              <p className="cert-subtitle">Probability Problem Solving — Grade 8 Mathematics</p>
            </div>
          </div>

          <div className="cert-stats-row">
            <div className="cert-stat-box">
              <span className="stat-value">{xp}</span>
              <span className="stat-label">Total XP Earned</span>
            </div>
            <div className="cert-stat-box">
              <span className="stat-value">{totalStars}/30</span>
              <span className="stat-label">Festival Stars</span>
            </div>
            <div className="cert-stat-box">
              <span className="stat-value">
                {unlockedBadges.length}/{BADGES.length}
              </span>
              <span className="stat-label">Badges Unlocked</span>
            </div>
          </div>

          {/* Badges Panel */}
          <div className="badges-grid-container">
            <h3 style={{ fontFamily: 'var(--font-display)', color: '#ffd54f', fontSize: '1.3rem' }}>
              🏅 Detective Badges
            </h3>
            <div className="badges-flex-row">
              {BADGES.map((badge) => {
                const isUnlocked = unlockedBadges.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`badge-chip-card ${isUnlocked ? 'badge-unlocked' : 'badge-locked'}`}
                    title={badge.description}
                  >
                    <span>{badge.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Reflection Journal Prompt */}
          <div className="reflection-journal-box">
            <h3 style={{ fontFamily: 'var(--font-display)', color: '#ffd54f', fontSize: '1.25rem' }}>
              📓 Detective&apos;s Game Design Journal
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              &quot;Design your own fair festival game. What is the chance of winning, and how do you know it&apos;s fair? Tell Dicey!&quot;
            </p>
            <textarea
              className="journal-textarea"
              rows="4"
              placeholder="Describe your fair festival game and its probability..."
              value={reflectionText}
              onChange={(e) => setReflectionText(e.target.value)}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}>
              <button
                className="btn btn-primary"
                onClick={handleSaveJournal}
                disabled={!reflectionText.trim() || saved}
              >
                {saved ? <CheckCircle2 size={16} /> : <Sparkles size={16} />}
                <span>{saved ? 'Journal Saved! ✓' : 'Save to Journal'}</span>
              </button>
            </div>
          </div>

          {/* Restart Journey Button */}
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
            <button className="btn btn-secondary" onClick={onRestart}>
              <RotateCcw size={16} />
              <span>Start Fresh ChanceQuest Session</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

