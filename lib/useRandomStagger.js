import { useCallback, useRef } from 'react';

const minDelay = 10;
const maxDelay = 50;

// Runs queued callbacks one at a time, in random order, with a random delay before each.
export function useRandomStagger() {
  const queue = useRef([]);
  const running = useRef(false);

  return useCallback(callback => {
    function scheduleNext() {
      running.current = queue.current.length > 0;
      if (!running.current) return;

      setTimeout(
        () => {
          const index = Math.floor(Math.random() * queue.current.length);
          const [next] = queue.current.splice(index, 1);
          next();
          scheduleNext();
        },
        minDelay + Math.random() * (maxDelay - minDelay)
      );
    }

    queue.current.push(callback);
    if (!running.current) scheduleNext();
  }, []);
}
