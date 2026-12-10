import { audioMap } from './audioMap.js';
import { toSpokenText } from './spokenText.js';
import { VOICE_ID, MODEL_ID, VOICE_SETTINGS } from './voiceConfig.js';

if (typeof window !== 'undefined' && window.speechSynthesis) {
  try {
    window.speechSynthesis.cancel();
  } catch (e) {}
}

let currentAudio = null;
let currentQueue = null;
let elevenLabsAuthFailed = false;
const sessionCache = new Map();
const inflight = new Map();

export const assetUrl = (p) => {
  const base = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/';
  return `${base}${String(p).replace(/^\//, '')}`;
};

export const say = (text) => ({ text, style: 'statement' });
export const ask = (text) => ({ text, style: 'question' });
export const cheer = (text) => ({ text, style: 'encouragement' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct = (text) => ({ text, style: 'instruction' });

export function stopNarration() {
  currentQueue = null;
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {}
  }
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch (e) {}
    currentAudio = null;
  }
}

let audioCtx = null;
function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function unlockAudio() {
  getAudioContext();
}

export function playSFX(type = 'click') {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.06);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    } else if (type === 'correct') {
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.12, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.24);
      });
    } else if (type === 'wrong') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(170, now + 0.18);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    } else if (type === 'spin') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.35);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    } else if (type === 'dice') {
      [0, 0.07, 0.14].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(320 + idx * 60, now + offset);
        gain.gain.setValueAtTime(0.05, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.04);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.05);
      });
    } else if (type === 'coin') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1046.5, now);
      osc.frequency.exponentialRampToValueAtTime(1567.98, now + 0.14);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
    }
  } catch (e) {}
}

export const playClick = () => playSFX('click');
export const playChime = () => playSFX('correct');
export const playBuzz = () => playSFX('wrong');

export async function getAudioUrl(text, style = 'statement') {
  if (!text || typeof text !== 'string') return null;

  // 1. Pre-generated static asset check
  if (audioMap && audioMap[text]) {
    return assetUrl(audioMap[text]);
  }

  const key = `${style}|${text}`;
  if (sessionCache.has(key)) return sessionCache.get(key);
  if (inflight.has(key)) return inflight.get(key);

  const spoken = toSpokenText(text);
  const proxyUrl =
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_TTS_PROXY_URL) ||
    assetUrl('api/elevenlabs');

  const p = (async () => {
    if (!elevenLabsAuthFailed) {
      try {
        const res = await fetch(proxyUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: spoken, style }),
        });
        if (res.ok) {
          const blob = await res.blob();
          const url = URL.createObjectURL(blob);
          sessionCache.set(key, url);
          return url;
        }
        if (res.status === 401 || res.status === 403 || res.status === 503) {
          elevenLabsAuthFailed = true;
        }
      } catch (e) {}
    }

    const apiKey =
      (typeof import.meta !== 'undefined' && import.meta.env?.VITE_ELEVENLABS_API_KEY) || '';
    if (apiKey && !elevenLabsAuthFailed) {
      try {
        const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
          method: 'POST',
          headers: {
            'xi-api-key': apiKey,
            'Content-Type': 'application/json',
            Accept: 'audio/mpeg',
          },
          body: JSON.stringify({
            text: spoken,
            model_id: MODEL_ID,
            voice_settings: VOICE_SETTINGS[style] || VOICE_SETTINGS.statement,
          }),
        });
        if (res.ok) {
          const blob = await res.blob();
          const url = URL.createObjectURL(blob);
          sessionCache.set(key, url);
          return url;
        }
        if (res.status === 401 || res.status === 403) {
          elevenLabsAuthFailed = true;
        }
      } catch (e) {}
    }
    return null;
  })().finally(() => {
    inflight.delete(key);
  });

  inflight.set(key, p);
  return p;
}

function playAudioClip(url, token) {
  return new Promise((resolve) => {
    if (currentQueue !== token) {
      resolve();
      return;
    }
    const audio = new Audio(url);
    currentAudio = audio;
    audio.onended = () => {
      if (currentAudio === audio) currentAudio = null;
      resolve();
    };
    audio.onerror = () => {
      if (currentAudio === audio) currentAudio = null;
      resolve();
    };
    audio.play().catch(() => resolve());
  });
}

export async function narrate(segments, enabled = true) {
  if (!enabled || !segments || !Array.isArray(segments) || segments.length === 0) {
    stopNarration();
    return;
  }
  stopNarration();
  const token = Symbol('queue');
  currentQueue = token;

  for (let i = 0; i < segments.length; i++) {
    if (currentQueue !== token) break;
    const seg = segments[i];
    if (!seg || !seg.text) continue;

    // Eagerly preload next segment
    if (i + 1 < segments.length && segments[i + 1]?.text) {
      getAudioUrl(segments[i + 1].text, segments[i + 1].style).catch(() => {});
    }

    const url = await getAudioUrl(seg.text, seg.style);
    if (currentQueue !== token) break;
    if (url) {
      await playAudioClip(url, token);
    }
  }
}

