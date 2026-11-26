import { useEffect } from 'react';
import { ANIMATION_CONFIG } from '@/data/animations';

export const useMatrixRain = (
  canvasRef: React.RefObject<HTMLCanvasElement>,
  enabled = true,
) => {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!enabled) {
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const w = window.innerWidth;
    const isPhone = w <= 480;
    const isTablet = w > 480 && w <= 1024;
    const isDesktop = w > 1024;

    if (!ctx) return;

    // ── Performance tiers ──────────────────────────────────────────
    const { mobile, tablet, desktop } = ANIMATION_CONFIG.matrixRain;

    // Desktop: native DPR, mobile/tablet capped at 1
    const dpr = isDesktop ? Math.min(window.devicePixelRatio || 1, 2) : 1;

    const COLS = isPhone ? mobile.cols : isTablet ? tablet.cols : desktop.cols;
    const FPS = isPhone ? mobile.fps : isTablet ? tablet.fps : desktop.fps;
    const FRAME_MS = 1000 / FPS;

    // Minimal char set on mobile for faster Math.random index lookups
    const chars = isPhone
      ? '01{}[]/*#=+-;:.abcdefghi'
      : isTablet
        ? '01{}[]/*#=+-;:.abcdefghi'
        : '01{}[]<>/*#=+-;:.abcdefghijklmnopqrstuvwxyz';

    const fontSize = isPhone
      ? mobile.fontSize
      : isTablet
        ? tablet.fontSize
        : desktop.fontSize;

    const setSize = () => {
      const cssW = window.innerWidth;
      const cssH = window.innerHeight;
      canvas.width = cssW * dpr;
      canvas.height = cssH * dpr;
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
      if (dpr !== 1) ctx.scale(dpr, dpr);
    };
    setSize();

    // Column stride — auto on desktop, fixed count on mobile/tablet
    const colStride =
      COLS > 0 ? Math.floor(window.innerWidth / COLS) : fontSize;
    const columns = COLS > 0 ? COLS : Math.floor(window.innerWidth / colStride);

    interface Drop {
      y: number;
      depth: number;
      speed: number;
    }
    const drops: Drop[] = Array.from({ length: columns }, () => ({
      y: Math.random() * -50,
      depth: Math.random(),
      speed: isPhone
        ? 0.6 + Math.random() * 0.8 // very slow on phone
        : isTablet
          ? 0.9 + Math.random() * 1.4
          : 1.5 + Math.random() * 3.5,
    }));

    let lastTime = 0;
    let rafId: number;
    let paused = false;

    const draw = (ts: number) => {
      rafId = requestAnimationFrame(draw);
      if (paused) return;
      if (ts - lastTime < FRAME_MS) return;
      lastTime = ts;

      const cw = canvas.width / dpr;
      const ch = canvas.height / dpr;

      // Fade trail — less transparent on mobile = faster visual reset
      ctx.fillStyle = isPhone
        ? 'rgba(255,255,255,0.10)'
        : isTablet
          ? 'rgba(255,255,255,0.08)'
          : 'rgba(255,255,255,0.06)';
      ctx.fillRect(0, 0, cw, ch);

      const charLen = chars.length;
      for (let i = 0; i < drops.length; i++) {
        const drop = drops[i];
        const char = chars[(Math.random() * charLen) | 0];
        const fSize = isPhone ? fontSize : fontSize * (0.5 + drop.depth * 0.7);
        const opacity = isPhone
          ? 0.35 + drop.depth * 0.4
          : 0.05 + drop.depth * 0.25;

        ctx.font = `${fSize}px monospace`;
        ctx.fillStyle = `rgba(0,0,0,${opacity * 1.5})`;
        ctx.fillText(char, i * colStride, drop.y * fontSize);

        // Trail char — skip on phone to save one fillText per frame
        if (!isPhone && drop.y > 1) {
          ctx.fillStyle = `rgba(0,0,0,${opacity})`;
          ctx.fillText(
            chars[(Math.random() * charLen) | 0],
            i * colStride,
            (drop.y - 1) * fontSize,
          );
        }

        drop.y += drop.speed;

        // Reset threshold — higher on mobile so columns reset sooner
        const resetThreshold = isPhone ? 0.93 : isTablet ? 0.96 : 0.97;
        if (drop.y * fontSize > ch && Math.random() > resetThreshold) {
          drop.y = -(Math.random() * 10 + 2);
          drop.depth = Math.random();
          drop.speed = isPhone
            ? 0.6 + Math.random() * 0.8
            : isTablet
              ? 0.9 + Math.random() * 1.4
              : 1 + drop.depth * 2;
        }
      }
    };

    rafId = requestAnimationFrame(draw);

    // ── Pause when tab is hidden ──────────────────────────────────
    const onVisibility = () => {
      paused = document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibility);

    // ── Pause when hero is out of viewport (IntersectionObserver) ─
    let io: IntersectionObserver | null = null;
    const hero = canvas.parentElement;
    if (hero && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        ([entry]) => {
          paused = !entry.isIntersecting;
        },
        { threshold: 0.01 },
      );
      io.observe(hero);
    }

    // ── Resize ────────────────────────────────────────────────────
    const onResize = () => setSize();
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      io?.disconnect();
    };
  }, [canvasRef, enabled]);
};
