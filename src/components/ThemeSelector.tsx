import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronDown, Check, Sparkles, X } from 'lucide-react';
import { useTheme, type SiteTheme } from '@/context/ThemeContext';
import { playClick, playHover } from '@/hooks/useSoundEffects';

interface ThemeOption {
  id: SiteTheme;
  label: string;
  shortLabel: string;
  description: string;
  swatch: [string, string];
}

const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'default',
    label: 'Neo-Brutalist',
    shortLabel: 'Classic',
    description: 'Clean monochrome & paper grain',
    swatch: ['#F5F5F5', '#171717'],
  },
  {
    id: 'comic',
    label: 'Retro Comic Press',
    shortLabel: 'Comic',
    description: 'Deep black, white & mustard gold',
    swatch: ['#171717', '#D9B45B'],
  },
  {
    id: 'halloween',
    label: 'Halloween Spirit',
    shortLabel: 'Spooky',
    description: 'Monochrome with pumpkin & bats',
    swatch: ['#111111', '#FF7518'],
  },
  {
    id: 'junglee',
    label: 'Zen Botanical',
    shortLabel: 'Zen',
    description: 'Minimalist Japanese Zen, stone & sage',
    swatch: ['#1A1A1A', '#4B5842'],
  },
  {
    id: 'space',
    label: 'Space',
    shortLabel: 'Space',
    description: 'Monochrome void & celestial line-art',
    swatch: ['#08080A', '#F4F4F5'],
  },
];

export const ThemeSelector: React.FC = () => {
  const { theme, setTheme, isComic, isHalloween, isJunglee, isSpace } =
    useTheme();
  const [open, setOpen] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentTheme =
    THEME_OPTIONS.find((opt) => opt.id === theme) ?? THEME_OPTIONS[0];

  const dismissHint = useCallback(() => {
    setShowHint(false);
    try {
      localStorage.setItem('site_theme_hint_dismissed', 'true');
      window.dispatchEvent(new Event('theme-hint-dismissed'));
    } catch {
      // safe fallback
    }
  }, []);

  // Subtle first-time onboarding tip: appears after loading screen settles
  useEffect(() => {
    try {
      if (
        localStorage.getItem('site_theme_hint_dismissed') === 'true' ||
        localStorage.getItem('site_theme') === 'halloween' ||
        localStorage.getItem('site_theme') === 'comic' ||
        localStorage.getItem('site_theme') === 'junglee' ||
        localStorage.getItem('site_theme') === 'space'
      ) {
        return;
      }
    } catch {
      return;
    }

    // Delay until loading screen completes (~3.4s)
    const timer = setTimeout(() => {
      setShowHint(true);
    }, 3400);

    // Auto-dismiss after 11s so it never lingers
    const autoDismiss = setTimeout(() => {
      setShowHint(false);
    }, 14400);

    const onDismiss = () => setShowHint(false);
    window.addEventListener('theme-hint-dismissed', onDismiss);

    return () => {
      clearTimeout(timer);
      clearTimeout(autoDismiss);
      window.removeEventListener('theme-hint-dismissed', onDismiss);
    };
  }, []);

  const getHintMessage = () => {
    if (theme === 'space') {
      return (
        <>
          Exploring <strong className="font-black text-white">Space</strong>?
          Click here to switch back to{' '}
          <strong className="font-black">Classic</strong> or try{' '}
          <strong className="font-black">Zen</strong>,{' '}
          <strong className="font-black">Comic</strong> &amp;{' '}
          <strong className="font-black">Halloween</strong>!
        </>
      );
    }
    if (theme === 'junglee') {
      return (
        <>
          Exploring{' '}
          <strong className="font-black text-[#4B5842]">Zen Botanical</strong>?
          Click here to switch back to{' '}
          <strong className="font-black">Classic</strong> or explore{' '}
          <strong className="font-black">Comic</strong> &amp;{' '}
          <strong className="font-black">Halloween</strong>!
        </>
      );
    }
    if (theme === 'halloween') {
      return (
        <>
          Enjoying{' '}
          <strong className="font-black text-[#FF7518]">
            Halloween Spirit
          </strong>
          ? Click here to switch back to{' '}
          <strong className="font-black">Classic</strong> or try{' '}
          <strong className="font-black">Zen</strong> &amp;{' '}
          <strong className="font-black">Comic</strong>!
        </>
      );
    }
    if (theme === 'comic') {
      return (
        <>
          In <strong className="font-black text-[#D9B45B]">Comic Press</strong>{' '}
          edition? Click here to switch back to{' '}
          <strong className="font-black">Classic</strong> or try{' '}
          <strong className="font-black">Zen</strong> &amp;{' '}
          <strong className="font-black">Halloween</strong>!
        </>
      );
    }
    return (
      <>
        Click here to explore the{' '}
        <strong className="font-black">Zen Botanical</strong>,{' '}
        <strong className="font-black">Comic Press</strong> &amp;{' '}
        <strong className="font-black">Halloween</strong> editions!
      </>
    );
  };

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    const onScroll = () => setOpen(false);

    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, [open]);

  const handleSelect = (nextTheme: SiteTheme) => {
    playClick();
    dismissHint();
    setTheme(nextTheme);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        data-nav-trigger="true"
        onClick={() => {
          playClick();
          dismissHint();
          setOpen((prev) => !prev);
        }}
        onMouseEnter={playHover}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Select theme (current: ${currentTheme.label})`}
        title={`Theme: ${currentTheme.label}`}
        className={`inline-flex items-center gap-1.5 px-2.5 py-2 border-2 transition-all duration-200 active:scale-95 rounded-none font-mono text-[10px] font-black uppercase tracking-wider select-none ${
          isSpace
            ? 'border border-white/20 bg-[#111114] text-[#F4F4F5] hover:border-white'
            : isComic
              ? 'border-[#D9D9D9] bg-[#171717] text-[#FFFFFF] shadow-[3px_3px_0px_#D9B45B] hover:border-[#D9B45B] hover:text-[#D9B45B]'
              : isHalloween
                ? 'border-black bg-white text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:border-[#FF7518] hover:shadow-[4px_4px_0px_0px_#FF7518]'
                : isJunglee
                  ? 'border-black bg-white text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:border-[#4B5842] hover:shadow-[4px_4px_0px_0px_#4B5842]'
                  : 'border-black bg-white text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white hover:shadow-none hover:translate-x-[1px] hover:translate-y-[1px]'
        }`}
      >
        <ThemeIcon theme={theme} />
        <span className="hidden sm:inline">{currentTheme.shortLabel}</span>
        <ChevronDown
          className={`w-3 h-3 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Responsive First-Time Onboarding Tooltip Callout */}
      {showHint && !open && (
        <div
          role="status"
          aria-live="polite"
          className={`absolute right-0 top-full mt-2.5 w-60 sm:w-64 p-3 z-50 rounded-none border animate-in fade-in slide-in-from-top-2 duration-300 ${
            isSpace
              ? 'bg-[#111114] border-white/25 text-[#F4F4F5]'
              : isComic
                ? 'border-2 bg-[#171717] border-[#D9B45B] text-[#FFFFFF] shadow-[5px_5px_0px_#B58B32]'
                : isHalloween
                  ? 'border-2 bg-[#0B0B0B] border-[#FF7518] text-[#F5F5F5] shadow-[5px_5px_0px_#FF7518]'
                  : isJunglee
                    ? 'border-2 bg-white border-black text-black shadow-[5px_5px_0px_#4B5842]'
                    : 'border-2 bg-white border-black text-black shadow-[5px_5px_0px_rgba(0,0,0,1)]'
          }`}
        >
          {/* Top Notch Arrow pointing to theme button */}
          <div
            aria-hidden="true"
            className={`absolute -top-1.5 right-4 sm:right-8 w-3 h-3 rotate-45 border-t border-l ${
              isSpace
                ? 'bg-[#111114] border-white/25'
                : isComic
                  ? 'border-t-2 border-l-2 bg-[#171717] border-[#D9B45B]'
                  : isHalloween
                    ? 'border-t-2 border-l-2 bg-[#0B0B0B] border-[#FF7518]'
                    : isJunglee
                      ? 'border-t-2 border-l-2 bg-white border-black'
                      : 'border-t-2 border-l-2 bg-white border-black'
            }`}
          />

          {/* Header Row */}
          <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-current/15">
            <div className="flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    isComic
                      ? 'bg-[#D9B45B]'
                      : isHalloween
                        ? 'bg-[#FF7518]'
                        : isJunglee
                          ? 'bg-[#4B5842]'
                          : 'bg-green-500'
                  }`}
                />
                <span
                  className={`relative inline-flex rounded-full h-2 w-2 ${
                    isComic
                      ? 'bg-[#D9B45B]'
                      : isHalloween
                        ? 'bg-[#FF7518]'
                        : isJunglee
                          ? 'bg-[#4B5842]'
                          : 'bg-green-600'
                  }`}
                />
              </span>
              <span
                className={
                  isComic
                    ? 'text-[#D9B45B]'
                    : isHalloween
                      ? 'text-[#FF7518]'
                      : isJunglee
                        ? 'text-[#4B5842]'
                        : ''
                }
              >
                Switch Theme
              </span>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                dismissHint();
              }}
              aria-label="Dismiss theme notification"
              className="p-0.5 hover:opacity-60 transition-opacity"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Content */}
          <p className="mt-2 text-[11px] leading-snug font-medium opacity-90">
            {getHintMessage()}
          </p>

          {/* Action Trigger */}
          <div className="mt-2.5 flex items-center justify-end">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                playClick();
                dismissHint();
                setOpen(true);
              }}
              className={`px-2.5 py-1 font-mono text-[9px] font-black uppercase tracking-wider border transition-all active:scale-95 ${
                isComic
                  ? 'bg-[#D9B45B] text-[#171717] border-[#D9B45B] hover:bg-[#B58B32]'
                  : isHalloween
                    ? 'bg-[#FF7518] text-black border-[#FF7518] hover:bg-white'
                    : isJunglee
                      ? 'bg-[#4B5842] text-white border-[#4B5842] hover:bg-[#2D3A29]'
                      : 'bg-black text-white border-black hover:bg-neutral-800'
              }`}
            >
              {theme === 'default' ? 'Explore Themes →' : 'Switch Theme →'}
            </button>
          </div>
        </div>
      )}

      {open && (
        <div
          role="menu"
          aria-label="Theme Options"
          className={`absolute right-0 mt-2.5 w-60 p-2 z-50 rounded-none border animate-in fade-in slide-in-from-top-2 duration-150 ${
            isSpace
              ? 'bg-[#111114] border-white/25 text-[#F4F4F5]'
              : isComic
                ? 'border-2 bg-[#FFFFFF] border-[#171717] text-[#171717] shadow-[6px_6px_0px_#D9B45B]'
                : isHalloween
                  ? 'border-2 bg-white border-black text-black shadow-[6px_6px_0px_#FF7518]'
                  : isJunglee
                    ? 'border-2 bg-white border-black text-black shadow-[6px_6px_0px_#4B5842]'
                    : 'border-2 bg-white border-black text-black shadow-[6px_6px_0px_rgba(0,0,0,1)]'
          }`}
        >
          <div
            className={`px-2 py-1.5 mb-1.5 border-b font-mono text-[9px] font-black uppercase tracking-[0.2em] ${
              isSpace
                ? 'border-white/10 text-[#A1A1AA]'
                : isComic
                  ? 'border-[#D9D9D9] text-[#888888]'
                  : isJunglee
                    ? 'border-black/10 text-[#4B5842]'
                    : 'border-black/10 text-black/50'
            }`}
          >
            Select Theme
          </div>

          <div className="space-y-1">
            {THEME_OPTIONS.map((opt) => {
              const isSelected = opt.id === theme;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  onClick={() => handleSelect(opt.id)}
                  onMouseEnter={playHover}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 text-left transition-colors rounded-none border ${
                    isSelected
                      ? isSpace
                        ? 'bg-[#F4F4F5] border-[#F4F4F5] text-[#08080A]'
                        : isComic
                          ? 'bg-[#D9B45B] border-[#171717] text-[#171717]'
                          : isHalloween
                            ? 'bg-black border-black text-[#FF7518]'
                            : isJunglee
                              ? 'bg-black border-black text-[#8A9A86]'
                              : 'bg-black border-black text-white'
                      : isSpace
                        ? 'bg-transparent border-transparent text-[#F4F4F5] hover:bg-white/[0.06] hover:border-white/25'
                        : isComic
                          ? 'bg-transparent border-transparent text-[#171717] hover:bg-[#D9D9D9]'
                          : isJunglee
                            ? 'bg-transparent border-transparent text-black hover:bg-[#4B5842]/10'
                            : 'bg-transparent border-transparent text-black hover:bg-black/5'
                  }`}
                >
                  {/* Dual swatch badge */}
                  <span className="flex shrink-0 border border-black/30">
                    <span
                      className="w-2.5 h-5"
                      style={{ backgroundColor: opt.swatch[0] }}
                    />
                    <span
                      className="w-2.5 h-5"
                      style={{ backgroundColor: opt.swatch[1] }}
                    />
                  </span>

                  <span className="flex-1 min-w-0">
                    <span className="block font-mono text-[11px] font-black uppercase tracking-wider leading-tight">
                      {opt.label}
                    </span>
                    <span
                      className={`block text-[10px] leading-tight mt-0.5 truncate ${
                        isSelected
                          ? isSpace
                            ? 'text-[#08080A]/70'
                            : isComic
                              ? 'text-[#171717]/80'
                              : isJunglee
                                ? 'text-[#8A9A86]'
                                : 'opacity-75'
                          : isSpace
                            ? 'text-[#A1A1AA]'
                            : isComic
                              ? 'text-[#888888]'
                              : isJunglee
                                ? 'text-black/60'
                                : 'text-black/50'
                      }`}
                    >
                      {opt.description}
                    </span>
                  </span>

                  {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

const ThemeIcon = ({ theme }: { theme: SiteTheme }) => {
  if (theme === 'space') {
    return (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none">
        <circle cx="12" cy="12" r="5" fill="#08080A" stroke="#F4F4F5" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="3.4"
          transform="rotate(-24 12 12)"
          stroke="#F4F4F5"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  if (theme === 'junglee') {
    return (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none">
        <path
          d="M12 2V22"
          stroke="#4B5842"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M9 8H15"
          stroke="#2D3A29"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M9 16H15"
          stroke="#2D3A29"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M12 8C14 6 17 6.5 18 9"
          stroke="#8A9A86"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M12 16C10 14 7 14.5 6 17"
          stroke="#8A9A86"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (theme === 'comic') {
    return (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none">
        <polygon
          points="12,1.5 14.8,7.5 21.5,5.5 17.5,11 22.5,15.5 16,16.8 16.5,22.5 12,18 7.5,22.5 8,16.8 1.5,15.5 6.5,11 2.5,5.5 9.2,7.5"
          fill="#D9B45B"
          stroke="#FFFFFF"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  if (theme === 'halloween') {
    return (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none">
        <path
          d="M11 2 C11 0 13 0 14 3"
          stroke="#22C55E"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <ellipse
          cx="12"
          cy="14"
          rx="9"
          ry="7.5"
          fill="#FF7518"
          stroke="#000"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  return <Sparkles className="w-3.5 h-3.5 shrink-0" />;
};

export default ThemeSelector;
