import type { FocusEvent } from 'react';

/** For a sideways row's onFocus: someone tabbing through it always sees the whole item, in the middle. */
export default function centerOnFocus({ currentTarget: row, target }: FocusEvent<HTMLElement>) {
  if (!target.matches(':focus-visible')) return;
  const item = target.closest('li') ?? target;
  row.scrollLeft = item.offsetLeft - (row.clientWidth - item.offsetWidth) / 2;
}
