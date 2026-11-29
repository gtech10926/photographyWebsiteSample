import { useState } from 'react';
import type { ImgHTMLAttributes } from 'react';
import { img, srcSet } from '@/lib/images';

interface Props extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  width?: number;
  sizes?: string;
  priority?: boolean;
}

/** Lazy-loaded, responsive image that fades in once decoded. */
export function Img({ src, width = 1200, sizes = '100vw', priority, className = '', alt = '', ...rest }: Props) {
  const [loaded, setLoaded] = useState(false);
  return (
    <img
      src={img(src, width)}
      srcSet={srcSet(src)}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      {...(priority ? ({ fetchpriority: 'high' } as Record<string, string>) : {})}
      onLoad={() => setLoaded(true)}
      className={`transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
      {...rest}
    />
  );
}
