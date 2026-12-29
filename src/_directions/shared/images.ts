const files = import.meta.glob<string>('../img/**/*.webp', { eager: true, import: 'default', query: '?url' });

/** A picture by its path under src/_directions/img, without the extension. */
export function img(name: string) {
  const url = files[`../img/${name}.webp`];
  if (!url) throw new Error(`No picture called ${name}`);
  return url;
}
