import { useCallback, useEffect, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';
import { gsap } from '@/lib/gsap';
import { useGSAPContext } from '@/hooks/useGSAPContext';
import { useTheme, type SiteTheme } from '@/context/ThemeContext';

interface LoadingScreenProps {
  onComplete: () => void;
}

interface PreloaderPalette {
  front: string;
  back: string;
  accent: string;
  accentEdge: string;
  text: string;
  muted: string;
  seam: string;
  colEdge: string;
  label: string;
}

const THEME_PALETTES: Record<SiteTheme, PreloaderPalette> = {
  default: {
    front: '#0A0A0A',
    back: '#262626',
    accent: '#FFFFFF',
    accentEdge: 'rgba(255, 255, 255, 0.28)',
    text: '#FAFAFA',
    muted: 'rgba(250, 250, 250, 0.48)',
    seam: 'rgba(255, 255, 255, 0.14)',
    colEdge: 'rgba(255, 255, 255, 0.045)',
    label: 'PORTFOLIO // V3.0',
  },
  halloween: {
    front: '#0B0B0B',
    back: '#FF7518',
    accent: '#FF7518',
    accentEdge: 'rgba(255, 160, 72, 0.65)',
    text: '#F5F5F5',
    muted: 'rgba(245, 245, 245, 0.5)',
    seam: 'rgba(255, 117, 24, 0.24)',
    colEdge: 'rgba(255, 117, 24, 0.07)',
    label: 'NOCTURNE // EDITION',
  },
  comic: {
    front: '#171717',
    back: '#D9B45B',
    accent: '#D9B45B',
    accentEdge: 'rgba(255, 255, 255, 0.45)',
    text: '#FFFFFF',
    muted: 'rgba(217, 217, 217, 0.56)',
    seam: 'rgba(217, 217, 217, 0.22)',
    colEdge: 'rgba(255, 255, 255, 0.06)',
    label: 'ISSUE NO. 01 // NOIR',
  },
  junglee: {
    front: '#1A1A1A',
    back: '#4B5842',
    accent: '#8A9A86',
    accentEdge: 'rgba(184, 197, 180, 0.45)',
    text: '#F2F0EA',
    muted: 'rgba(194, 184, 163, 0.72)',
    seam: 'rgba(138, 154, 134, 0.25)',
    colEdge: 'rgba(138, 154, 134, 0.075)',
    label: 'ZEN BOTANICAL // WASHI',
  },
  space: {
    front: '#08080A',
    back: '#27272A',
    accent: '#FFFFFF',
    accentEdge: 'rgba(255, 255, 255, 0.34)',
    text: '#F4F4F5',
    muted: 'rgba(161, 161, 170, 0.72)',
    seam: 'rgba(255, 255, 255, 0.16)',
    colEdge: 'rgba(255, 255, 255, 0.05)',
    label: 'PORTFOLIO // SPACE',
  },
};

const getStairColumnCount = (): number => {
  if (typeof window === 'undefined') return 6;
  if (window.innerWidth < 640) return 4;
  if (window.innerWidth < 1024) return 5;
  return 6;
};

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const { theme, isJunglee, prefersReducedMotion } = useTheme();
  const lenis = useLenis();
  const palette = THEME_PALETTES[theme] ?? THEME_PALETTES.default;

  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const hasCompletedRef = useRef(false);
  const isExitingRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const [colCount, setColCount] = useState<number>(getStairColumnCount);

  // Keep stair count responsive across breakpoints until the exit begins
  useEffect(() => {
    const onResize = () => {
      if (isExitingRef.current) return;
      const next = getStairColumnCount();
      setColCount((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Pause smooth scrolling while the preloader covers the viewport
  useEffect(() => {
    lenis?.stop();
    return () => {
      lenis?.start();
    };
  }, [lenis]);

  const finishOnce = useCallback(() => {
    if (hasCompletedRef.current) return;
    hasCompletedRef.current = true;
    lenis?.start();
    onCompleteRef.current();
  }, [lenis]);

  // Optional Escape key skip
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || isExitingRef.current || !containerRef.current) {
        return;
      }
      isExitingRef.current = true;
      timelineRef.current?.kill();
      if (counterRef.current) counterRef.current.textContent = '100';
      if (statusRef.current) statusRef.current.textContent = 'READY';
      if (progressBarRef.current) {
        gsap.set(progressBarRef.current, { scaleX: 1 });
      }
      containerRef.current.style.pointerEvents = 'none';

      if (prefersReducedMotion) {
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.2,
          ease: 'power2.out',
          onComplete: finishOnce,
        });
        return;
      }

      const skipTl = gsap.timeline({ onComplete: finishOnce });
      timelineRef.current = skipTl;
      skipTl.to(
        '.ds-content-upper',
        { yPercent: -35, opacity: 0, duration: 0.24, ease: 'power2.inOut' },
        0,
      );
      skipTl.to(
        '.ds-content-lower',
        { yPercent: 35, opacity: 0, duration: 0.24, ease: 'power2.inOut' },
        0,
      );
      skipTl.to(
        '.ds-seam',
        { opacity: 0, duration: 0.2, ease: 'power2.out' },
        0,
      );
      skipTl.to(
        '.ds-front-upper',
        {
          yPercent: -102,
          duration: 0.45,
          stagger: { each: 0.03, from: 'center' },
          ease: 'power3.inOut',
          force3D: true,
        },
        0.04,
      );
      skipTl.to(
        '.ds-front-lower',
        {
          yPercent: 102,
          duration: 0.45,
          stagger: { each: 0.03, from: 'center' },
          ease: 'power3.inOut',
          force3D: true,
        },
        0.04,
      );
      skipTl.to(
        '.ds-back-upper',
        {
          yPercent: -102,
          duration: 0.48,
          stagger: { each: 0.03, from: 'center' },
          ease: 'power3.inOut',
          force3D: true,
        },
        0.1,
      );
      skipTl.to(
        '.ds-back-lower',
        {
          yPercent: 102,
          duration: 0.48,
          stagger: { each: 0.03, from: 'center' },
          ease: 'power3.inOut',
          force3D: true,
        },
        0.1,
      );
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prefersReducedMotion, lenis, finishOnce]);

  useGSAPContext(
    () => {
      if (!containerRef.current) return;

      // Reduced motion: brief clean progress settle + fade out
      if (prefersReducedMotion) {
        if (counterRef.current) counterRef.current.textContent = '100';
        if (statusRef.current) statusRef.current.textContent = 'READY';
        if (progressBarRef.current) {
          gsap.set(progressBarRef.current, { scaleX: 1 });
        }

        const reducedTl = gsap.timeline({ onComplete: finishOnce });
        timelineRef.current = reducedTl;
        reducedTl.to(containerRef.current, {
          opacity: 0,
          duration: 0.28,
          delay: 0.2,
          ease: 'power2.out',
        });
        return;
      }

      const loadDuration = isJunglee ? 1.45 : 1.3;
      const loadEase = isJunglee ? 'power2.inOut' : 'power3.inOut';
      const exitEase = isJunglee ? 'power3.inOut' : 'power4.inOut';
      const stairDuration = isJunglee ? 0.9 : 0.78;
      const backStairDuration = isJunglee ? 0.95 : 0.82;
      const stairStagger = isJunglee ? 0.06 : 0.055;
      const layerOffset = isJunglee ? 0.1 : 0.095;
      const settleHold = isJunglee ? 0.22 : 0.18;

      const counter = { val: 0 };
      const tl = gsap.timeline({
        onComplete: finishOnce,
      });
      timelineRef.current = tl;

      // Keep stairs strictly closed with GPU layers primed on frame 0
      gsap.set(
        '.ds-front-upper, .ds-front-lower, .ds-back-upper, .ds-back-lower',
        {
          yPercent: 0,
          force3D: true,
        },
      );
      gsap.set('.ds-progress', { scaleX: 0, transformOrigin: '50% 50%' });

      // 1. Subtle reveal of wordmark and metadata above/below the center seam
      tl.from(
        '.ds-reveal-up',
        {
          yPercent: 110,
          duration: isJunglee ? 0.9 : 0.75,
          stagger: 0.06,
          ease: isJunglee ? 'power3.out' : 'expo.out',
          force3D: true,
        },
        0.08,
      );

      tl.from(
        '.ds-fade',
        {
          opacity: 0,
          y: 8,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power2.out',
          force3D: true,
        },
        0.14,
      );

      // 2. Drive numeric counter and symmetric center hairline together
      tl.to(
        counter,
        {
          val: 100,
          duration: loadDuration,
          ease: loadEase,
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = Math.round(counter.val)
                .toString()
                .padStart(3, '0');
            }
          },
          onComplete: () => {
            if (statusRef.current) {
              statusRef.current.textContent = 'READY';
            }
          },
        },
        0.1,
      );

      tl.to(
        '.ds-progress',
        {
          scaleX: 1,
          duration: loadDuration,
          ease: loadEase,
          force3D: true,
        },
        0.1,
      );

      // 3. Brief crisp beat at 100%, then unlock pointer & split text outward
      tl.addLabel('exit', `+=${settleHold}`);

      tl.call(
        () => {
          isExitingRef.current = true;
          if (containerRef.current) {
            containerRef.current.style.pointerEvents = 'none';
          }
        },
        undefined,
        'exit',
      );

      tl.to(
        '.ds-content-upper',
        {
          yPercent: -38,
          opacity: 0,
          duration: isJunglee ? 0.48 : 0.4,
          ease: 'power3.inOut',
          force3D: true,
        },
        'exit',
      );

      tl.to(
        '.ds-content-lower',
        {
          yPercent: 38,
          opacity: 0,
          duration: isJunglee ? 0.48 : 0.4,
          ease: 'power3.inOut',
          force3D: true,
        },
        'exit',
      );

      tl.to(
        '.ds-seam',
        {
          opacity: 0,
          duration: 0.35,
          ease: 'power2.inOut',
          force3D: true,
        },
        'exit',
      );

      // 4. Primary front double stairs part upward & downward from the center
      tl.to(
        '.ds-front-upper',
        {
          yPercent: -102,
          duration: stairDuration,
          stagger: { each: stairStagger, from: 'center' },
          ease: exitEase,
          force3D: true,
        },
        'exit+=0.08',
      );

      tl.to(
        '.ds-front-lower',
        {
          yPercent: 102,
          duration: stairDuration,
          stagger: { each: stairStagger, from: 'center' },
          ease: exitEase,
          force3D: true,
        },
        'exit+=0.08',
      );

      // 5. Trailing accent back stairs follow for unmistakable double-stair depth
      tl.to(
        '.ds-back-upper',
        {
          yPercent: -102,
          duration: backStairDuration,
          stagger: { each: stairStagger, from: 'center' },
          ease: exitEase,
          force3D: true,
        },
        `exit+=${0.08 + layerOffset}`,
      );

      tl.to(
        '.ds-back-lower',
        {
          yPercent: 102,
          duration: backStairDuration,
          stagger: { each: stairStagger, from: 'center' },
          ease: exitEase,
          force3D: true,
        },
        `exit+=${0.08 + layerOffset}`,
      );
    },
    containerRef,
    [colCount, prefersReducedMotion, isJunglee],
  );

  const columns = Array.from({ length: colCount }, (_, i) => i);

  return (
    <div
      ref={containerRef}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[9999] overflow-hidden select-none"
      style={{ cursor: 'none' }}
    >
      {/* ── Layer 1 (Back): Trailing accent double stairs ──────────────── */}
      <div
        className="absolute inset-0 z-10 flex w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        {columns.map((idx) => (
          <div key={`back-${idx}`} className="relative flex-1 h-full">
            <div
              className="ds-back-upper absolute inset-x-[-1px] top-0 h-[calc(50%+1px)] will-change-transform"
              style={{
                backgroundColor: palette.back,
                borderBottom: `1px solid ${palette.accentEdge}`,
              }}
            />
            <div
              className="ds-back-lower absolute inset-x-[-1px] bottom-0 h-[calc(50%+1px)] will-change-transform"
              style={{
                backgroundColor: palette.back,
                borderTop: `1px solid ${palette.accentEdge}`,
              }}
            />
          </div>
        ))}
      </div>

      {/* ── Layer 2 (Front): Primary ink double stairs ─────────────────── */}
      <div
        className="absolute inset-0 z-20 flex w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        {columns.map((idx) => {
          const isLast = idx === colCount - 1;
          return (
            <div key={`front-${idx}`} className="relative flex-1 h-full">
              <div
                className="ds-front-upper absolute inset-x-[-1px] top-0 h-[calc(50%+1px)] will-change-transform"
                style={{
                  backgroundColor: palette.front,
                  borderRight: isLast ? 'none' : `1px solid ${palette.colEdge}`,
                }}
              />
              <div
                className="ds-front-lower absolute inset-x-[-1px] bottom-0 h-[calc(50%+1px)] will-change-transform"
                style={{
                  backgroundColor: palette.front,
                  borderRight: isLast ? 'none' : `1px solid ${palette.colEdge}`,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* ── Layer 3: Center seam + mirrored upper/lower typography ─────── */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        {/* Top subtle metadata bar */}
        <div
          className="ds-content-upper absolute inset-x-0 top-0 flex items-center justify-between px-5 sm:px-8 lg:px-12 pt-5 sm:pt-7 font-mono text-[9px] sm:text-[10px] tracking-[0.26em] uppercase"
          style={{ color: palette.muted }}
        >
          <span className="ds-fade">{palette.label}</span>
          <span className="ds-fade hidden sm:inline">VIJAYAWADA, IN</span>
          <span className="ds-fade sm:hidden">17.38° N</span>
        </div>

        {/* Upper half: Wordmark anchored directly above the exact 50% seam */}
        <div className="ds-content-upper absolute inset-x-0 bottom-1/2 flex flex-col items-center text-center px-6 pb-5 sm:pb-7">
          <div className="overflow-hidden mb-2 sm:mb-3">
            <p
              className="ds-reveal-up font-mono text-[10px] sm:text-xs tracking-[0.28em] sm:tracking-[0.4em] uppercase"
              style={{ color: palette.muted }}
            >
              Durga Vara Prasad
            </p>
          </div>
          <div className="overflow-hidden">
            <p
              className="ds-reveal-up font-sans font-black uppercase leading-none tracking-[-0.04em] text-[clamp(2.5rem,11vw,5.25rem)]"
              style={{ color: palette.text }}
            >
              DVP
              <span style={{ color: palette.accent }}>.</span>
            </p>
          </div>
        </div>

        {/* Center seam track & symmetric progress hairline pinned at exact 50% */}
        <div
          className="ds-seam absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-[1px] overflow-hidden will-change-transform"
          style={{ backgroundColor: palette.seam }}
        >
          <div
            ref={progressBarRef}
            className="ds-progress absolute inset-0 w-full h-full will-change-transform"
            style={{
              backgroundColor: palette.accent,
              transformOrigin: '50% 50%',
            }}
          />
        </div>

        {/* Lower half: Tabular counter + live status anchored directly below 50% */}
        <div className="ds-content-lower absolute inset-x-0 top-1/2 flex items-center justify-center gap-3 sm:gap-4 px-6 pt-5 sm:pt-7">
          <div
            className="font-mono font-bold tabular-nums leading-none tracking-tight whitespace-nowrap text-[clamp(1.25rem,3.5vw,2rem)]"
            style={{ color: palette.text }}
          >
            <span ref={counterRef}>000</span>
            <span
              className="text-[0.62em] ml-0.5 font-normal"
              style={{ color: palette.muted }}
            >
              %
            </span>
          </div>
          <span
            className="h-3.5 w-[1px]"
            style={{ backgroundColor: palette.seam }}
            aria-hidden="true"
          />
          <span
            ref={statusRef}
            className="ds-fade font-mono text-[9px] sm:text-[10px] tracking-[0.28em] sm:tracking-[0.34em] uppercase"
            style={{ color: palette.accent }}
          >
            LOADING
          </span>
        </div>

        {/* Bottom subtle metadata bar */}
        <div
          className="ds-content-lower absolute inset-x-0 bottom-0 flex items-center justify-between px-5 sm:px-8 lg:px-12 pb-5 sm:pb-7 font-mono text-[9px] sm:text-[10px] tracking-[0.24em] uppercase"
          style={{ color: palette.muted }}
        >
          <span className="ds-fade">FULL STACK &amp; AI</span>
          <span className="ds-fade hidden sm:inline">PRESS ESC TO SKIP</span>
          <span className="ds-fade sm:hidden">EST. 2026</span>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
