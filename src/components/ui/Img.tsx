import type { ImgHTMLAttributes } from 'react';
import photos from '@/lib/images.json';

export type Photo = keyof typeof photos;

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> & { name: Photo; alt: string; priority?: boolean };

/** A photo from public/images. The browser picks the smallest size that still looks sharp. */
export function Img({ name, alt, sizes = '(max-width: 820px) 100vw, 640px', priority = false, ...rest }: Props) {
  const { width, height, widths } = photos[name];
  const file = (w: number) => `/images/${name}-${w}.webp`;
  return (
    <img
      {...rest}
      src={file(widths[widths.length - 1])}
      srcSet={widths.map((w) => `${file(w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  );
}
