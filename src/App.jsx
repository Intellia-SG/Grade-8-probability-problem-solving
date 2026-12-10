import React, { useReducer, useEffect, useCallback } from 'react';
import { Home, Volume2, VolumeX } from 'lucide-react';
import FloatingSymbols from './components/FloatingSymbols';
import JourneyBar from './components/JourneyBar';
import IntroScreen from './components/IntroScreen';
import WonderPhase from './components/phases/WonderPhase';
import StoryPhase from './components/phases/StoryPhase';
import SimulatePhase from './components/phases/SimulatePhase';
import PracticePhase from './components/phases/PracticePhase';
import ReflectPhase from './components/phases/ReflectPhase';
import { BADGES, checkNewBadges } from './utils/badgeEngine';
import { calcXP, calcTotalStars } from './utils/scoring';
import { buildWorld } from './utils/sessionBuilder';
import { freshSeed } from './utils/rng';
import { stopNarration, unlockAudio } from './utils/audio';

const STORAGE_KEY = 'intellia_probability_session_v1';

const initialState = {
  phase: 'intro',
  wonderVote: null,
  simStationsComplete: [false, false, false],
  bigRunDone: false,

  sessionSeed: null,
  worldAttempts: Array(10).fill(0),
  worldQuestions: Array(10).fill(null),
  currentWorld: 0,
  currentQuestionIndex: 0,
  worldScores: Array(10).fill(null),
  typeCorrect: {},

  xp: 0,
  totalStars: 0,
  streak: 0,
  maxStreak: 0,
  badges: [],
  unlockedBadgeToast: null,

  phaseComplete: {
    intro: true,
    wonder: false,
    story: false,
    simulate: false,
    practice: false,
    reflect: false,
  },

  audioEnabled: true,
  numberFormat: 'fraction',
};

function withBadges(nextState) {
  const newIds = checkNewBadges(nextState);
  if (!newIds.length) return nextState;
  return {
    ...nextState,
    badges: [...nextState.badges, ...newIds],
    unlockedBadgeToast: newIds[0],
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'RESTORE_SESSION':
      return { ...state, ...action.payload, unlockedBadgeToast: null };

    case 'RESET_SESSION':
      return { ...initialState, audioEnabled: state.audioEnabled };

    case 'SET_PHASE': {
      const nextPhase = action.payload;
      if (nextPhase === 'practice' && !state.phaseComplete.simulate) {
        return state; // learn-first gate
      }
      if (nextPhase === 'practice') {
        const seed = state.sessionSeed ?? freshSeed();
        const worldQuestions = [...state.worldQuestions];
        if (!worldQuestions[state.currentWorld]) {
          worldQuestions[state.currentWorld] = buildWorld(
            seed,
            state.currentWorld,
            state.worldAttempts[state.currentWorld]
          );
        }
        return withBadges({ ...state, phase: 'practice', sessionSeed: seed, worldQuestions });
      }
      return withBadges({ ...state, phase: nextPhase });
    }

    case 'COMPLETE_PHASE_AND_GO': {
      const { completed, next } = action.payload;
      const phaseComplete = { ...state.phaseComplete, [completed]: true };
      const base = { ...state, phaseComplete };
      if (next === 'practice') {
        if (!phaseComplete.simulate) return withBadges(base);
        const seed = state.sessionSeed ?? freshSeed();
        const worldQuestions = [...state.worldQuestions];
        if (!worldQuestions[state.currentWorld]) {
          worldQuestions[state.currentWorld] = buildWorld(
            seed,
            state.currentWorld,
            state.worldAttempts[state.currentWorld]
          );
        }
        return withBadges({ ...base, phase: 'practice', sessionSeed: seed, worldQuestions });
      }
      return withBadges({ ...base, phase: next });
    }

    case 'SET_WONDER_VOTE':
      return { ...state, wonderVote: action.payload };

    case 'UPDATE_SIM_STATIONS': {
      const simStationsComplete = action.payload;
      const allDone = simStationsComplete.every(Boolean);
      const phaseComplete = allDone
        ? { ...state.phaseComplete, simulate: true }
        : state.phaseComplete;
      return withBadges({ ...state, simStationsComplete, phaseComplete });
    }

    case 'BIG_RUN_DONE':
      return withBadges({ ...state, bigRunDone: true });

    case 'SET_WORLD': {
      const w = action.payload;
      const seed = state.sessionSeed ?? freshSeed();
      const worldQuestions = [...state.worldQuestions];
      if (!worldQuestions[w]) {
        worldQuestions[w] = buildWorld(seed, w, state.worldAttempts[w]);
      }
      return {
        ...state,
        sessionSeed: seed,
        currentWorld: w,
        currentQuestionIndex: 0,
        worldQuestions,
      };
    }

    case 'RETRY_WORLD': {
      const w = action.payload;
      const seed = state.sessionSeed ?? freshSeed();
      const worldAttempts = [...state.worldAttempts];
      worldAttempts[w] += 1;
      const worldQuestions = [...state.worldQuestions];
      worldQuestions[w] = buildWorld(seed, w, worldAttempts[w]);
      const worldScores = [...state.worldScores];
      worldScores[w] = null;
      return {
        ...state,
        sessionSeed: seed,
        worldAttempts,
        worldQuestions,
        worldScores,
        currentWorld: w,
        currentQuestionIndex: 0,
        totalStars: calcTotalStars(worldScores),
      };
    }

    case 'ANSWER_QUESTION': {
      const { question, isCorrect, attempt, usedHint, simplified } = action.payload;
      if (!isCorrect) {
        return { ...state, streak: 0 };
      }
      const xpEarned = calcXP(attempt, usedHint, state.streak, simplified);
      const newStreak = state.streak + 1;
      const worldScores = [...state.worldScores];
      worldScores[state.currentWorld] = (worldScores[state.currentWorld] || 0) + 1;
      const typeCorrect = {
        ...state.typeCorrect,
        [question.type]: (state.typeCorrect[question.type] || 0) + 1,
      };
      return withBadges({
        ...state,
        xp: state.xp + xpEarned,
        streak: newStreak,
        maxStreak: Math.max(state.maxStreak, newStreak),
        worldScores,
        typeCorrect,
        totalStars: calcTotalStars(worldScores),
      });
    }

    case 'NEXT_QUESTION':
      return { ...state, currentQuestionIndex: state.currentQuestionIndex + 1 };

    case 'COMPLETE_REFLECT':
      return withBadges({
        ...state,
        phaseComplete: { ...state.phaseComplete, reflect: true },
      });

    case 'TOGGLE_AUDIO':
      return { ...state, audioEnabled: !state.audioEnabled };

    case 'CYCLE_NUMBER_FORMAT': {
      const order = ['fraction', 'decimal', 'percent'];
      const nextFmt = order[(order.indexOf(state.numberFormat) + 1) % order.length];
      return { ...state, numberFormat: nextFmt };
    }

    case 'CLEAR_BADGE_TOAST':
      return { ...state, unlockedBadgeToast: null };

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    stopNarration();
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.timestamp && Date.now() - parsed.timestamp < 86400000) {
          dispatch({ type: 'RESTORE_SESSION', payload: parsed });
        }
      }
    } catch (e) {}
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ ...state, unlockedBadgeToast: null, timestamp: Date.now() })
        );
      } catch (e) {}
    }, 250);
    return () => clearTimeout(t);
  }, [state]);

  useEffect(() => {
    if (!state.unlockedBadgeToast) return;
    const t = setTimeout(() => dispatch({ type: 'CLEAR_BADGE_TOAST' }), 4000);
    return () => clearTimeout(t);
  }, [state.unlockedBadgeToast]);

  const goHome = useCallback(() => {
    stopNarration();
    dispatch({ type: 'SET_PHASE', payload: 'intro' });
  }, []);

  const toastBadge = state.unlockedBadgeToast
    ? BADGES.find((b) => b.id === state.unlockedBadgeToast)
    : null;

  return (
    <div className="app-container">
      <FloatingSymbols />

      {state.phase !== 'intro' && (
        <button className="home-btn" onClick={goHome} title="Return to Intro">
          <Home size={18} />
          <span>Home</span>
        </button>
      )}

      {state.phase === 'intro' && (
        <button
          className="audio-toggle-btn"
          onClick={() => {
            unlockAudio();
            if (state.audioEnabled) stopNarration();
            dispatch({ type: 'TOGGLE_AUDIO' });
          }}
          title={state.audioEnabled ? 'Mute Voice Audio' : 'Enable Voice Audio'}
          aria-label={state.audioEnabled ? 'Mute Voice Audio' : 'Enable Voice Audio'}
        >
          {state.audioEnabled ? (
            <Volume2 size={22} color="#ffd54f" />
          ) : (
            <VolumeX size={22} color="#ff6b6b" />
          )}
        </button>
      )}

      <JourneyBar
        currentPhase={state.phase}
        onSelectPhase={(p) => {
          unlockAudio();
          stopNarration();
          dispatch({ type: 'SET_PHASE', payload: p });
        }}
        completedPhases={state.phaseComplete}
        audioEnabled={state.audioEnabled}
        onToggleAudio={() => {
          unlockAudio();
          if (state.audioEnabled) stopNarration();
          dispatch({ type: 'TOGGLE_AUDIO' });
        }}
      />

      <main className="main-stage">
        {state.phase === 'intro' && (
          <IntroScreen
            simulateComplete={state.phaseComplete.simulate}
            onStart={() => {
              unlockAudio();
              dispatch({ type: 'SET_PHASE', payload: 'wonder' });
            }}
            onSelectPhase={(targetPhase) => {
              unlockAudio();
              stopNarration();
              dispatch({ type: 'SET_PHASE', payload: targetPhase });
            }}
          />
        )}

        {state.phase === 'wonder' && (
          <WonderPhase
            audioEnabled={state.audioEnabled}
            wonderVote={state.wonderVote}
            onVote={(v) => dispatch({ type: 'SET_WONDER_VOTE', payload: v })}
            onNext={() => {
              stopNarration();
              dispatch({
                type: 'COMPLETE_PHASE_AND_GO',
                payload: { completed: 'wonder', next: 'story' },
              });
            }}
          />
        )}

        {state.phase === 'story' && (
          <StoryPhase
            audioEnabled={state.audioEnabled}
            wonderVote={state.wonderVote}
            onNext={() => {
              stopNarration();
              dispatch({
                type: 'COMPLETE_PHASE_AND_GO',
                payload: { completed: 'story', next: 'simulate' },
              });
            }}
          />
        )}

        {state.phase === 'simulate' && (
          <SimulatePhase
            audioEnabled={state.audioEnabled}
            completedStations={state.simStationsComplete}
            setCompletedStations={(arr) =>
              dispatch({ type: 'UPDATE_SIM_STATIONS', payload: arr })
            }
            onBigRun={() => dispatch({ type: 'BIG_RUN_DONE' })}
            onSimulationsComplete={() =>
              dispatch({
                type: 'UPDATE_SIM_STATIONS',
                payload: [true, true, true],
              })
            }
            onNext={() => {
              stopNarration();
              dispatch({
                type: 'COMPLETE_PHASE_AND_GO',
                payload: { completed: 'simulate', next: 'practice' },
              });
            }}
          />
        )}

        {state.phase === 'practice' && (
          <PracticePhase
            state={state}
            audioEnabled={state.audioEnabled}
            onSelectWorld={(w) => dispatch({ type: 'SET_WORLD', payload: w })}
            onRetryWorld={(w) => dispatch({ type: 'RETRY_WORLD', payload: w })}
            onAnswerQuestion={(p) => dispatch({ type: 'ANSWER_QUESTION', payload: p })}
            onNextQuestion={() => dispatch({ type: 'NEXT_QUESTION' })}
            onCycleNumberFormat={() => dispatch({ type: 'CYCLE_NUMBER_FORMAT' })}
            onNextPhase={() => {
              stopNarration();
              dispatch({
                type: 'COMPLETE_PHASE_AND_GO',
                payload: { completed: 'practice', next: 'reflect' },
              });
            }}
          />
        )}

        {state.phase === 'reflect' && (
          <ReflectPhase
            audioEnabled={state.audioEnabled}
            xp={state.xp}
            worldScores={state.worldScores}
            unlockedBadges={state.badges}
            numberFormat={state.numberFormat}
            onCompleteReflect={() => dispatch({ type: 'COMPLETE_REFLECT' })}
            onRestart={() => {
              stopNarration();
              localStorage.removeItem(STORAGE_KEY);
              dispatch({ type: 'RESET_SESSION' });
            }}
          />
        )}
      </main>

      {toastBadge && (
        <div className="badge-toast" role="status">
          <span style={{ fontSize: '1.8rem' }}>{toastBadge.icon}</span>
          <div>
            <div style={{ fontSize: '0.78rem', color: '#ffd54f', fontWeight: 800 }}>
              BADGE UNLOCKED!
            </div>
            <div style={{ fontWeight: 800, color: '#ffffff' }}>{toastBadge.name}</div>
          </div>
        </div>
      )}
    </div>
  );
}

