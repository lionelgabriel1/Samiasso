import React, { useEffect, useCallback, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { ImageWithFallback } from './ImageWithFallback.tsx';

export const Lightbox: React.FC = () => {
  const { lightboxPhoto, setLightboxPhoto, gallery } = useApp();
  const touchStartX = useRef<number | null>(null);

  const currentIndex = lightboxPhoto
    ? gallery.findIndex((p) => p.id === lightboxPhoto.id)
    : -1;

  const handleNext = useCallback(() => {
    if (!lightboxPhoto || gallery.length === 0) return;
    const idx = gallery.findIndex((p) => p.id === lightboxPhoto.id);
    if (idx === -1) return;
    setLightboxPhoto(gallery[(idx + 1) % gallery.length]);
  }, [lightboxPhoto, gallery, setLightboxPhoto]);

  const handlePrev = useCallback(() => {
    if (!lightboxPhoto || gallery.length === 0) return;
    const idx = gallery.findIndex((p) => p.id === lightboxPhoto.id);
    if (idx === -1) return;
    setLightboxPhoto(gallery[(idx - 1 + gallery.length) % gallery.length]);
  }, [lightboxPhoto, gallery, setLightboxPhoto]);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxPhoto, handleNext, handlePrev, setLightboxPhoto]);

  if (!lightboxPhoto) return null;

  const showNav = gallery.length > 1 && currentIndex !== -1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Visualizador de imagem ampliada"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b2743]/90 backdrop-blur-sm p-4 animate-fade-in"
      onClick={() => setLightboxPhoto(null)}
    >
      <div
        className="relative max-w-4xl w-full bg-[#10385F] rounded-2xl overflow-hidden shadow-2xl border border-white/15 animate-fade-scale"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null || !showNav) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const delta = touchStartX.current - endX;
          touchStartX.current = null;
          if (Math.abs(delta) > 42) {
            if (delta > 0) handleNext();
            else handlePrev();
          }
        }}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-white/10 bg-[#10385F]">
          <div className="min-w-0 pr-4">
            <div className="flex items-center gap-2 text-xs text-[#F28C28] font-semibold tabular-nums">
              <span>{lightboxPhoto.category}</span>
              {showNav && (
                <>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span className="text-slate-300">
                    {currentIndex + 1} / {gallery.length}
                  </span>
                </>
              )}
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white mt-0.5 truncate">
              {lightboxPhoto.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            className="w-10 h-10 flex items-center justify-center rounded-xl text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            aria-label="Fechar visualizador"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Image Frame */}
        <div className="relative bg-[#06182b] flex items-center justify-center min-h-[320px] sm:min-h-[400px] max-h-[70vh]">
          <ImageWithFallback
            src={lightboxPhoto.url}
            alt={lightboxPhoto.title}
            eager={true}
            className="max-h-[70vh] w-auto max-w-full object-contain mx-auto"
          />

          {showNav && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-xl bg-[#10385F]/80 hover:bg-[#1456A0] text-white border border-white/20 backdrop-blur-md transition-colors cursor-pointer"
                aria-label="Imagem anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-xl bg-[#10385F]/80 hover:bg-[#1456A0] text-white border border-white/20 backdrop-blur-md transition-colors cursor-pointer"
                aria-label="Próxima imagem"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption */}
        {lightboxPhoto.caption && (
          <div className="px-5 sm:px-6 py-3.5 bg-[#0b2743] text-xs sm:text-sm text-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/10">
            <p className="leading-relaxed">{lightboxPhoto.caption}</p>
            {lightboxPhoto.date && (
              <span className="text-xs text-slate-400 shrink-0 tabular-nums">{lightboxPhoto.date}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
