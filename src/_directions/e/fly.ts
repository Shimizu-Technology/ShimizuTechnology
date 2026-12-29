/** The tapped screen flies into its project page, and back again, where the browser can do it. Elsewhere it is a plain link. */
type Swap = Event & { viewTransition?: { finished: Promise<void> } | null; activation?: { entry?: { url: string | null } } };

const slugIn = (url?: string | null) => (url ? new URL(url).searchParams.get('p') : null);

function lend(slug: string | null, event: Swap) {
  const image = slug && document.querySelector<HTMLElement>(`[data-tile="${CSS.escape(slug)}"] img`);
  if (!image || !event.viewTransition) return;
  image.style.viewTransitionName = 'shot';
  event.viewTransition.finished.finally(() => { image.style.viewTransitionName = ''; });
}

export function listenForFlight() {
  window.addEventListener('pageswap', (event) => lend(slugIn((event as Swap).activation?.entry?.url), event as Swap));
  window.addEventListener('pagereveal', (event) => {
    const from = (window as { navigation?: { activation?: { from?: { url: string | null } } } }).navigation?.activation?.from?.url;
    lend(slugIn(from), event as Swap);
  });
}
