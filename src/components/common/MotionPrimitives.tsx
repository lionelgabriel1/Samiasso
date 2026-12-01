import React, { useEffect, useRef, useState } from 'react';

interface FadeInViewProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const FadeInView: React.FC<FadeInViewProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [isVisible, setIsVisible] = useState(() => prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion || isVisible) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion, isVisible]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(14px)',
        transitionProperty: 'opacity, transform',
        transitionDuration: '360ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: `${Math.round(delay * 1000)}ms`,
      }}
    >
      {children}
    </div>
  );
};

interface PageHeaderBannerProps {
  kicker?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export const PageHeaderBanner: React.FC<PageHeaderBannerProps> = ({
  kicker,
  title,
  description,
  children,
}) => {
  return (
    <section className="relative bg-[#10385F] text-white py-14 sm:py-16 overflow-hidden border-b border-white/10">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 88% 20%, rgba(242, 140, 40, 0.32) 0%, transparent 45%), radial-gradient(circle at 12% 85%, rgba(20, 86, 160, 0.55) 0%, transparent 50%)',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            {kicker && (
              <span className="text-xs font-semibold text-[#F28C28] block mb-2">
                {kicker}
              </span>
            )}
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white">
              {title}
            </h1>
            {description && (
              <p className="text-slate-200 mt-3 text-sm sm:text-base leading-relaxed max-w-2xl">
                {description}
              </p>
            )}
          </div>
          {children && <div className="shrink-0">{children}</div>}
        </div>
      </div>
    </section>
  );
};
