export type WorkFilter = 'all' | 'websites' | 'business-software' | 'events-commerce' | 'our-products';

export const workFilters: ReadonlyArray<{ id: WorkFilter; label: string }> = [
  { id: 'all', label: 'All work' },
  { id: 'websites', label: 'Websites' },
  { id: 'business-software', label: 'Business software' },
  { id: 'events-commerce', label: 'Events & commerce' },
  { id: 'our-products', label: 'Our products' },
];

export function resolveWorkFilter(value: string | null): WorkFilter {
  return workFilters.find(({ id }) => id === value)?.id ?? 'all';
}

export const workFilterIds = workFilters.map(({ id }) => id).filter((id) => id !== 'all');

// The static breadcrumb runs this function on its own before the client bundle loads.
export function previousWorkUrl(referrer: string, origin: string, filters: readonly string[]) {
  if (!referrer) return '/work/';
  try {
    const ref = new URL(referrer);
    const filter = ref.searchParams.get('type');
    if (ref.origin === origin && /^\/work(?:\/index\.html|\/)?$/.test(ref.pathname) && filter && filters.includes(filter)) {
      return '/work/?type=' + filter;
    }
  } catch {
    // A missing or invalid referrer defaults to all projects.
  }
  return '/work/';
}
