import React, { useState, useEffect, useCallback, type ReactNode } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import {
  DEFAULT_THEME,
  LEGACY_HALLOWEEN_KEY,
  THEME_STORAGE_KEY,
  ThemeContext,
  VALID_THEMES,
  resolveInitialTheme,
  type SiteTheme,
} from '@/context/ThemeContext';

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [theme, setThemeState] = useState<SiteTheme>(resolveInitialTheme);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(
    () => {
      if (typeof window === 'undefined') return false;
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    },
  );

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  useEffect(() => {
    // Sync theme data attribute on html root for CSS selectors
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Keep theme in sync across browser tabs when localStorage changes
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (
        e.key === THEME_STORAGE_KEY ||
        e.key === LEGACY_HALLOWEEN_KEY ||
        e.key === null
      ) {
        setThemeState(resolveInitialTheme());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const setTheme = useCallback((nextTheme: SiteTheme) => {
    const safeTheme = VALID_THEMES.has(nextTheme) ? nextTheme : DEFAULT_THEME;
    setThemeState(safeTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, safeTheme);
      window.localStorage.setItem(
        LEGACY_HALLOWEEN_KEY,
        String(safeTheme === 'halloween'),
      );
      document.documentElement.setAttribute('data-theme', safeTheme);
    } catch {
      // safe fallback when storage is unavailable
    }

    // GSAP cinematic smooth shift
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced && typeof document !== 'undefined') {
      const veil = document.getElementById('theme-transition-veil');
      if (veil) {
        const veilColor =
          safeTheme === 'space'
            ? '#08080A'
            : safeTheme === 'comic'
              ? '#171717'
              : safeTheme === 'halloween'
                ? '#0B0B0B'
                : safeTheme === 'junglee'
                  ? '#4B5842'
                  : '#F5F5F5';
        veil.style.backgroundColor = veilColor;

        gsap.fromTo(
          veil,
          { opacity: 0.8 },
          {
            opacity: 0,
            duration: 0.42,
            ease: 'power2.out',
            overwrite: 'auto',
            onComplete: () => {
              ScrollTrigger.refresh();
              window.dispatchEvent(new Event('theme-shift-complete'));
            },
          },
        );
      }
    }
  }, []);

  const cycleTheme = useCallback(() => {
    const sequence: SiteTheme[] = [
      'default',
      'comic',
      'halloween',
      'junglee',
      'space',
    ];
    const currentIndex = sequence.indexOf(theme);
    const nextTheme = sequence[(currentIndex + 1) % sequence.length];
    setTheme(nextTheme);
  }, [theme, setTheme]);

  const toggleHalloween = useCallback(() => {
    setTheme(theme === 'halloween' ? 'default' : 'halloween');
  }, [theme, setTheme]);

  const toggleComic = useCallback(() => {
    setTheme(theme === 'comic' ? 'default' : 'comic');
  }, [theme, setTheme]);

  const toggleJunglee = useCallback(() => {
    setTheme(theme === 'junglee' ? 'default' : 'junglee');
  }, [theme, setTheme]);

  const toggleSpace = useCallback(() => {
    setTheme(theme === 'space' ? 'default' : 'space');
  }, [theme, setTheme]);

  const isHalloween = theme === 'halloween';
  const isComic = theme === 'comic';
  const isJunglee = theme === 'junglee';
  const isSpace = theme === 'space';
  const isDefault = theme === 'default';

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        cycleTheme,
        toggleHalloween,
        toggleComic,
        toggleJunglee,
        toggleSpace,
        isHalloween,
        isComic,
        isJunglee,
        isSpace,
        isDefault,
        prefersReducedMotion,
      }}
    >
      {/* GSAP Smooth Theme Transition Veil */}
      <div
        id="theme-transition-veil"
        aria-hidden="true"
        className="fixed inset-0 z-[100] pointer-events-none opacity-0 select-none backdrop-blur-sm"
        style={{ willChange: 'opacity' }}
      />
      {children}
    </ThemeContext.Provider>
  );
};
