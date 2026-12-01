import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback.tsx';
import { getOptimizedImageMeta } from '../../utils/imageVariants.ts';

export interface CarouselSlide {
  id: string;
  image: string;
  title: string;
  subtitle?: string;
  category?: string;
}

interface CarouselProps {
  slides: CarouselSlide[];
  autoPlayInterval?: number;
  aspectClassName?: string;
  onExpandSlide?: (slide: CarouselSlide) => void;
  ariaLabel?: string;
}

export const Carousel: React.FC<CarouselProps> = ({
  slides,
  autoPlayInterval = 5200,
  aspectClassName = 'aspect-[16/9] md:aspect-[21/9]',
  onExpandSlide,
  ariaLabel = 'Galeria em destaque do campus ITPSS',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isUserHoveredOrFocused, setIsUserHoveredOrFocused] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isPageHidden, setIsPageHidden] = useState(
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false,
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = slides.length;
  const isPaused = isUserHoveredOrFocused || isManuallyPaused || isPageHidden;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibilityChange = () => {
      setIsPageHidden(document.visibilityState === 'hidden');
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Preload next slide in responsive WebP format when available
  useEffect(() => {
    if (count <= 1) return;
    const nextSlide = slides[(currentIndex + 1) % count];
    if (!nextSlide?.image) return;
    const meta = getOptimizedImageMeta(nextSlide.image);
    const preloader = new window.Image();
    preloader.decoding = 'async';
    preloader.src = meta ? meta.webpFull : nextSlide.image;
  }, [slides, currentIndex, count]);

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (count <= 1 || isPaused || prefersReducedMotion || autoPlayInterval <= 0) return;
    const timer = window.setTimeout(goNext, autoPlayInterval);
    return () => window.clearTimeout(timer);
  }, [count, currentIndex, isPaused, prefersReducedMotion, autoPlayInterval, goNext]);

  if (count === 0) return null;

  const activeSlide = slides[currentIndex] || slides[0];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'Home') {
      e.preventDefault();
      setCurrentIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setCurrentIndex(count - 1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) > 42) {
      if (delta > 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carrossel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsUserHoveredOrFocused(true)}
      onMouseLeave={() => setIsUserHoveredOrFocused(false)}
      onFocus={() => setIsUserHoveredOrFocused(true)}
      onBlur={() => setIsUserHoveredOrFocused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative rounded-2xl overflow-hidden bg-[#10385F] border border-slate-200/80 shadow-sm group select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
    >
      {/* Slide Viewport */}
      <div className={`relative w-full overflow-hidden bg-[#0b2743] ${aspectClassName}`}>
        {slides.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <div
                key={isActive ? `${slide.id}-active` : slide.id}
                className={`w-full h-full ${
                  isActive && !prefersReducedMotion ? 'carousel-ken-burns' : ''
                }`}
              >
                <ImageWithFallback
                  src={slide.image}
                  alt={slide.title}
                  eager={idx === 0 || isActive}
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b2743]/92 via-[#10385F]/28 to-transparent pointer-events-none" />
            </div>
          );
        })}

        {/* Previous / Next Overlay Controls */}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Diapositivo anterior"
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#0b2743]/75 hover:bg-[#1456A0] text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-all cursor-pointer shadow-md opacity-90 sm:opacity-80 group-hover:opacity-100"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Próximo diapositivo"
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#0b2743]/75 hover:bg-[#1456A0] text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-all cursor-pointer shadow-md opacity-90 sm:opacity-80 group-hover:opacity-100"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Bottom Caption Overlay */}
        <div className="absolute bottom-0 inset-x-0 z-20 p-4 sm:p-6 md:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div key={activeSlide.id} className="max-w-2xl text-white carousel-caption-in">
            <div className="flex items-center gap-2 text-xs text-amber-200 font-medium mb-1 tabular-nums">
              {activeSlide.category && <span>{activeSlide.category}</span>}
              {activeSlide.category && <span aria-hidden="true">·</span>}
              <span>
                {currentIndex + 1} / {count}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white leading-snug">
              {activeSlide.title}
            </h3>
            {activeSlide.subtitle && (
              <p className="text-xs sm:text-sm text-slate-200 mt-1 line-clamp-2 leading-relaxed">
                {activeSlide.subtitle}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {onExpandSlide && (
              <button
                type="button"
                onClick={() => onExpandSlide(activeSlide)}
                aria-label={`Ampliar fotografia: ${activeSlide.title}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/20 backdrop-blur-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Ampliar</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Synchronized Progress Bar + Indicator & Pause Bar */}
      {count > 1 && (
        <div className="relative bg-[#0b2743] px-4 sm:px-6 py-3 flex items-center justify-between gap-4 border-t border-white/10">
          {!prefersReducedMotion && autoPlayInterval > 0 && (
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-[2px] bg-white/10 overflow-hidden"
            >
              <div
                key={`progress-${currentIndex}`}
                className="h-full w-full bg-[#F28C28] carousel-progress-bar"
                style={
                  {
                    '--carousel-duration': `${autoPlayInterval}ms`,
                    animationPlayState: isPaused ? 'paused' : 'running',
                  } as React.CSSProperties
                }
              />
            </div>
          )}

          <div className="flex items-center gap-2 flex-wrap" role="tablist" aria-label="Selecionar diapositivo">
            {slides.map((slide, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Ver imagem ${idx + 1}: ${slide.title}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-9 bg-[#F28C28]'
                      : 'w-2.5 bg-white/30 hover:bg-white/60'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-[11px] text-slate-300 hidden md:inline tabular-nums">
              {isPaused ? 'Em pausa' : 'Apresentação automática'}
            </span>
            <button
              type="button"
              onClick={() => setIsManuallyPaused((prev) => !prev)}
              aria-label={isManuallyPaused ? 'Retomar apresentação' : 'Pausar apresentação'}
              aria-pressed={isManuallyPaused}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold transition-colors cursor-pointer border border-white/15"
            >
              {isManuallyPaused ? (
                <>
                  <Play className="w-3 h-3 text-[#F28C28]" />
                  <span>Retomar</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3 text-slate-200" />
                  <span>Pausar</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
