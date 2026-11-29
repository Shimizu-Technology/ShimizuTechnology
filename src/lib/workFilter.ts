import type { WorkCategory } from '../data';

export type WorkFilter = 'all' | WorkCategory;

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
