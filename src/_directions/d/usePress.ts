import { useRef, type MouseEvent } from 'react';

/** For a button whose meaning changes when it's pressed: a second tap within half a second does nothing. */
export default function usePress() {
  const last = useRef({ at: -1000, key: '' });
  return (act: () => void, key = '') => ({ timeStamp }: MouseEvent) => {
    if (last.current.key === key && timeStamp - last.current.at < 500) return;
    last.current = { at: timeStamp, key };
    act();
  };
}
