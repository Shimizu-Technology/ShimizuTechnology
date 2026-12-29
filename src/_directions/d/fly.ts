/** The tapped screen flies into its project page and back, where the browser can do it. Elsewhere it is a plain link. */
type Swap = Event & { viewTransition?: { finished: Promise<void> } | null; activation?: { entry?: { url: string | null } } };

const slugIn = (url?: string | null) => (url ? new URL(url).searchParams.get('p') : null);

function lend(slug: string | null, event: Swap) {
  const tile = slug && document.querySelector<HTMLElement>(`[data-tile="${CSS.escape(slug)}"] img`);
  if (!tile || !event.viewTransition) return;
  const { top, bottom } = tile.getBoundingClientRect();
  if (bottom < 0 || top > window.innerHeight) return;
  // Only one thing on the page may carry the name, and it usually belongs to the frame.
  const frame = document.querySelector<HTMLElement>('.try-one:not([hidden]) .try-demo');
  if (frame) frame.style.viewTransitionName = 'none';
  tile.style.viewTransitionName = 'frame';
  event.viewTransition.finished.finally(() => {
    tile.style.viewTransitionName = '';
    if (frame) frame.style.viewTransitionName = '';
  });
}

export function listenForFlight() {
  window.addEventListener('pageswap', (event) => lend(slugIn((event as Swap).activation?.entry?.url), event as Swap));
  window.addEventListener('pagereveal', (event) => {
    const from = (window as { navigation?: { activation?: { from?: { url: string | null } } } }).navigation?.activation?.from?.url;
    lend(slugIn(from), event as Swap);
  });
}
