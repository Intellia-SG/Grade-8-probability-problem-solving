import { useState, useCallback, useRef } from 'react';

const shouldSample = (t) => t <= 20 || (t <= 200 && t % 5 === 0) || t % 25 === 0;

export function useSimulation(device) {
  const [state, setState] = useState({
    trials: 0,
    hits: 0,
    lastResult: null,
    history: [],
    running: false,
  });
  const rafRef = useRef(null);

  const run = useCallback(
    (count, onFinished) => {
      if (!device || typeof device.trial !== 'function') return;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);

      const batch = count <= 10 ? 1 : 50;
      let done = 0;

      setState((s) => ({ ...s, running: true }));

      const step = () => {
        setState((s) => {
          let { trials, hits, lastResult } = s;
          const history = [...s.history];
          for (let i = 0; i < batch && done < count; i++, done++) {
            trials++;
            const res = device.trial();
            const isHit = typeof res === 'object' ? Boolean(res.hit) : Boolean(res);
            lastResult = res;
            if (isHit) hits++;
            if (shouldSample(trials) || done === count - 1) {
              history.push({ x: trials, y: hits / trials });
            }
          }
          const finished = done >= count;
          if (finished && onFinished) {
            setTimeout(() => onFinished({ trials, hits }), 0);
          }
          return { trials, hits, lastResult, history, running: !finished };
        });

        if (done < count) {
          rafRef.current = requestAnimationFrame(step);
        }
      };

      rafRef.current = requestAnimationFrame(step);
    },
    [device]
  );

  const reset = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setState({ trials: 0, hits: 0, lastResult: null, history: [], running: false });
  }, []);

  return { ...state, run, reset };
}

