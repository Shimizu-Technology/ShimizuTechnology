// Put in the head of the pages with project tiles, by scripts/prerender.mjs. It has to be ready before the first paint.
(() => {
  // The tapped screen flies into its project page and back, where the browser can do it.
  const lend = (url, move) => {
    const slug = url && /^\/work\/([a-z-]+)\//.exec(new URL(url).pathname)?.[1];
    const tile = slug && document.querySelector(`[data-tile="${slug}"] img`);
    if (!tile || !move) return;
    const { top, bottom } = tile.getBoundingClientRect();
    if (bottom < 0 || top > window.innerHeight) return;
    tile.style.viewTransitionName = 'frame';
    const done = () => { tile.style.viewTransitionName = ''; };
    move.finished.then(done, done);
  };
  addEventListener('pageswap', (event) => lend(event.activation?.entry?.url, event.viewTransition));
  addEventListener('pagereveal', (event) => lend(window.navigation?.activation?.from?.url, event.viewTransition));
  // Coming back, the screens are already in place.
  if (performance.getEntriesByType('navigation')[0]?.type === 'back_forward') document.documentElement.dataset.still = '';
})();
