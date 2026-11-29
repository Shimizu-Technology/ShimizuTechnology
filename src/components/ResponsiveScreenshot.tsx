import type { ProjectImage } from '../data/projectPages';

function screenshotSrcSet(base: string) {
  return `${base}-560.webp 560w, ${base}-1120.webp 1120w`;
}

export default function ResponsiveScreenshot({
  image, base, sizes, eager = false,
}: {
  image: ProjectImage;
  base: string;
  sizes: string;
  eager?: boolean;
}) {
  return (
    <img
      src={`${base}-560.webp`} srcSet={screenshotSrcSet(base)} sizes={sizes}
      alt={image.alt} width={image.width} height={image.height}
      loading={eager ? 'eager' : 'lazy'} {...(eager && { fetchpriority: 'high' })} decoding="async"
    />
  );
}
