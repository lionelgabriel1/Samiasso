import React, { useEffect, useRef, useState } from 'react';
import { Building2 } from 'lucide-react';
import { getOptimizedImageMeta } from '../../utils/imageVariants.ts';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  fallbackClassName?: string;
  eager?: boolean;
  sizes?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackClassName = '',
  eager = false,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  width,
  height,
  onLoad,
  onError,
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(eager);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const meta = getOptimizedImageMeta(src);

  useEffect(() => {
    setHasError(false);
    if (eager) {
      setIsLoaded(true);
      return;
    }
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src, eager]);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle || 'Fotografia institucional ITPSS'}
        className={`w-full h-full bg-gradient-to-br from-[#10385F] via-[#1456A0] to-[#0b2743] flex flex-col items-center justify-center p-6 text-center text-white ${fallbackClassName || className}`}
      >
        <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center mb-3 text-[#F28C28]">
          <Building2 className="w-5 h-5" />
        </div>
        <span className="text-xs font-semibold text-white/90 max-w-xs leading-snug">
          {fallbackTitle || alt || 'Instituto Técnico Privado de Saúde Samiasso'}
        </span>
      </div>
    );
  }

  const imgElement = (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      width={width ?? meta?.width}
      height={height ?? meta?.height}
      loading={eager ? 'eager' : rest.loading ?? 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : rest.fetchPriority}
      referrerPolicy="no-referrer"
      onLoad={(e) => {
        setIsLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        setHasError(true);
        onError?.(e);
      }}
      className={`${className} ${
        eager
          ? 'opacity-100'
          : `transition-opacity duration-300 ease-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`
      }`}
      {...rest}
    />
  );

  if (meta) {
    return (
      <picture className="block w-full h-full">
        <source type="image/webp" srcSet={meta.webpSrcSet} sizes={sizes} />
        {imgElement}
      </picture>
    );
  }

  return imgElement;
};
