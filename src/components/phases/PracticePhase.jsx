import React, { useState, useEffect } from 'react';
import { Flame, Zap, Star, Sparkles } from 'lucide-react';
import WorldMap from '../quiz/WorldMap';
import QuestionRenderer from '../quiz/QuestionRenderer';
import FeedbackOverlay from '../shared/FeedbackOverlay';
import { WORLDS } from '../../data/worlds';
import { calcXP, calcStars, calcTotalStars, hasBonusCase } from '../../utils/scoring';
import { parseAnswer, isCorrectProbability } from '../../utils/answerCheck';
import { eq } from '../../utils/fraction';
import { buildBonusCase } from '../../utils/sessionBuilder';
import { narrate, playChime, playBuzz, getAudioUrl } from '../../utils/audio';
import { correctNarration, incorrectNarration } from '../../utils/narration';

export default function PracticePhase({
  state,
  onSelectWorld,
  onRetryWorld,
  onAnswerQuestion,
  onNextQuestion,
  onCycleNumberFormat,
  onNextPhase,
  audioEnabled,
}) {
  const [attemptCount, setAttemptCount] = useState(0);
  const [lastMisconception, setLastMisconception] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [bonusMode, setBonusMode] = useState(false);
  const [bonusQuestions, setBonusQuestions] = useState([]);
  const [bonusIdx, setBonusIdx] = useState(0);

  const {
    sessionSeed,
    worldAttempts,
    worldQuestions,
    currentWorld,
    currentQuestionIndex,
    worldScores,
    xp,
    streak,
    numberFormat,
  } = state;

  const activeList = bonusMode ? bonusQuestions : worldQuestions[currentWorld] || [];
  const activeIndex = bonusMode ? bonusIdx : currentQuestionIndex;
  const currentQuestion = activeList[activeIndex];
  const worldMeta = WORLDS[currentWorld] || WORLDS[0];

  // Prefetch next question audio
  useEffect(() => {
    const nextQ = activeList[activeIndex + 1];
    if (audioEnabled && nextQ?.questionText) {
      getAudioUrl(nextQ.questionText, 'question').catch(() => {});
    }
  }, [activeList, activeIndex, audioEnabled]);

  const handleAnswer = (payload) => {
    if (!currentQuestion) return;

    let isCorrect = false;
    let simplified = true;
    let misconception = null;

    if (payload.kind === 'grid') {
      isCorrect = payload.isCorrect;
    } else if (payload.kind === 'pad') {
      const parsed = parseAnswer(payload.raw);
      isCorrect = isCorrectProbability(parsed, currentQuestion.correct);
      simplified = parsed?.simplified ?? true;
    } else if (payload.kind === 'number') {
      isCorrect = Number(payload.raw) === Number(currentQuestion.correct);
    } else if (payload.kind === 'mcq') {
      const opt = payload.option;
      if (currentQuestion.answerKind === 'probability') {
        isCorrect = Boolean(opt?.isCorrect) || eq(opt, currentQuestion.correct);
        if (!isCorrect && opt?.misconception) misconception = opt.misconception;
      } else if (currentQuestion.answerKind === 'boolean') {
        const boolVal = String(opt).toLowerCase() === 'true';
        isCorrect = boolVal === Boolean(currentQuestion.correct);
      } else {
        isCorrect = String(opt).trim() === String(currentQuestion.correct).trim();
      }
    }

    if (isCorrect) {
      playChime();
      const attempt = attemptCount + 1;
      const usedHint = attemptCount > 0;
      const xpEarned = calcXP(attempt, usedHint, streak, simplified);

      if (!bonusMode) {
        onAnswerQuestion({
          question: currentQuestion,
          isCorrect: true,
          attempt,
          usedHint,
          simplified,
        });
      }

      narrate(correctNarration(), audioEnabled);
      setFeedback({
        isCorrect: true,
        xpEarned,
        explanation: currentQuestion.explanation,
        bonusNote: !simplified
          ? 'Equivalent fraction accepted! Next time simplify for +2 bonus XP.'
          : null,
      });
    } else {
      playBuzz();
      setLastMisconception(misconception);
      const nextAttempt = attemptCount + 1;
      setAttemptCount(nextAttempt);

      if (!bonusMode) {
        onAnswerQuestion({
          question: currentQuestion,
          isCorrect: false,
          attempt: nextAttempt,
          usedHint: nextAttempt > 1,
          simplified: false,
        });
      }

      narrate(incorrectNarration(), audioEnabled);
      if (nextAttempt >= 3) {
        setFeedback({
          isCorrect: false,
          xpEarned: 0,
          explanation: currentQuestion.explanation,
        });
      }
    }
  };

  const handleContinueFeedback = () => {
    setFeedback(null);
    setAttemptCount(0);
    setLastMisconception(null);

    if (bonusMode) {
      if (bonusIdx < bonusQuestions.length - 1) {
        setBonusIdx((i) => i + 1);
      } else {
        setBonusMode(false);
        setBonusIdx(0);
      }
      return;
    }

    if (currentQuestionIndex < activeList.length - 1) {
      onNextQuestion();
    } else if (currentWorld < 9) {
      onSelectWorld(currentWorld + 1);
    } else {
      onNextPhase();
    }
  };

  const currentWorldScore = worldScores[currentWorld] || 0;
  const totalStars = calcTotalStars(worldScores);
  const canPlayBonus = !bonusMode && hasBonusCase(worldScores[currentWorld]);

  return (
    <div className="phase-container practice-phase">
      <div className="glass-card phase-card">
        {/* Header Stats Bar */}
        <div className="play-stats-bar">
          <div className="stat-pill xp-pill">
            <Zap size={18} />
            <span>{xp} XP</span>
          </div>

          <div className="stat-pill streak-pill">
            <Flame size={18} className="flame-icon" />
            <span>{streak} Streak</span>
          </div>

          <div className="stat-pill" style={{ color: '#ffd54f' }}>
            <Star size={18} className="star-filled" />
            <span>{totalStars} / 30 Stars</span>
          </div>

          {/* Fraction / Decimal / % Global Toggle */}
          <button
            type="button"
            className="btn btn-secondary"
            style={{ padding: '6px 14px', fontSize: '0.85rem' }}
            onClick={onCycleNumberFormat}
            title="Switch display format: Fraction / Decimal / Percent"
          >
            Format: {numberFormat === 'fraction' ? '½ Fraction' : numberFormat === 'decimal' ? '0.5 Decimal' : '% Percent'}
          </button>

          <div style={{ fontWeight: 800, fontSize: '0.92rem', color: 'var(--text-muted)' }}>
            {bonusMode
              ? `Bonus Case Q${bonusIdx + 1}/3`
              : `Q${activeIndex + 1} of 10 (${worldMeta.landmark})`}
          </div>
        </div>

        {/* 10 World Map Selector */}
        <WorldMap
          worldScores={worldScores}
          currentWorld={currentWorld}
          onSelectWorld={(w) => {
            setBonusMode(false);
            setAttemptCount(0);
            setLastMisconception(null);
            onSelectWorld(w);
          }}
          onRetryWorld={(w) => {
            setBonusMode(false);
            setAttemptCount(0);
            setLastMisconception(null);
            onRetryWorld(w);
          }}
        />

        {canPlayBonus && (
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
            <button
              className="btn btn-secondary"
              style={{ borderColor: '#00e676', color: '#00e676', padding: '8px 16px' }}
              onClick={() => {
                setBonusQuestions(buildBonusCase(sessionSeed, currentWorld, worldAttempts[currentWorld]));
                setBonusIdx(0);
                setBonusMode(true);
                setAttemptCount(0);
              }}
            >
              <Sparkles size={16} />
              <span>3-Star Bonus Case Unlocked! (3 Extra Hard Questions)</span>
            </button>
          </div>
        )}

        {/* Current Question */}
        {currentQuestion ? (
          <QuestionRenderer
            question={currentQuestion}
            onAnswer={handleAnswer}
            attemptCount={attemptCount}
            numberFormat={numberFormat}
            lastMisconception={lastMisconception}
          />
        ) : (
          <div style={{ padding: 40, textAlign: 'center', color: '#00e5ff' }}>
            Generating unique probability cases...
          </div>
        )}

        <FeedbackOverlay feedback={feedback} onContinue={handleContinueFeedback} />
      </div>
    </div>
  );
}

