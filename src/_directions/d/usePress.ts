import { useRef, type MouseEvent, type PointerEvent } from 'react';

/** Longest pause between the two taps of a double tap, from the first lift to the second touch. */
const DOUBLE_TAP = 150;

/**
 * For a button whose next press means something else. A double tap counts once.
 * A quick tap on the next step always counts, and so does a tap on another button (`key`).
 */
export default function usePress() {
  const last = useRef({ at: -1000, key: '' });
  const down = useRef(0);
  return (act: () => void, key = '') => ({
    onPointerDown: ({ timeStamp }: PointerEvent) => { down.current = timeStamp; },
    onClick: ({ timeStamp, detail }: MouseEvent) => {
      // A keyboard press has no touch, only the click.
      const began = detail ? down.current : timeStamp;
      const again = last.current.key === key && began - last.current.at < DOUBLE_TAP;
      last.current = { at: timeStamp, key };
      if (!again) act();
    },
  });
}
