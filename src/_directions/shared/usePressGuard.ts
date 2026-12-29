import { useRef } from 'react';

/** Ignores a second press that lands too soon after the first, so a double tap counts once. */
export default function usePressGuard(wait = 900) {
  const last = useRef(-Infinity);
  return (action: () => void) => {
    const now = performance.now();
    if (now - last.current < wait) return;
    last.current = now;
    action();
  };
}
