import { useRef, type MouseEvent } from 'react';

/**
 * For a button whose next press means something else. `doing` names what a press does now, the same as its label.
 * As soon as a new label shows, a tap on it counts, however quick. A touch that began on the old label, and lifted
 * after the label changed under it, does nothing.
 */
export default function usePress() {
  const began = useRef<string>();
  return (act: () => void, doing: string) => ({
    onPointerDown: () => { began.current = doing; },
    onClick: ({ detail }: MouseEvent) => {
      const from = began.current;
      began.current = undefined;
      // A keyboard press has no touch, only the click.
      if (!detail || from === undefined || from === doing) act();
    },
  });
}
