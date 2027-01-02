import React, { useRef, useState, useEffect, useCallback } from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import { Github, ArrowUpRight } from 'lucide-react';
import { playClick, playHover } from '@/hooks/useSoundEffects';
import {
  useComic,
  useHalloween,
  useJunglee,
  useSpace,
} from '@/context/ThemeContext';

export const GithubGraph: React.FC = () => {
  const { isComic } = useComic();
  const { isHalloween } = useHalloween();
  const { isJunglee } = useJunglee();
  const { isSpace } = useSpace();

  const scrollRef = useRef<HTMLDivElement>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);

  const checkOverflow = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setIsOverflowing(el.scrollWidth > el.clientWidth + 4);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    checkOverflow();
    window.addEventListener('resize', checkOverflow, { passive: true });

    // On mobile/narrow viewports, start scrolled to the latest weeks
    const timer = window.setTimeout(() => {
      if (el.scrollWidth > el.clientWidth) {
        el.scrollLeft = el.scrollWidth;
      }
      checkOverflow();
    }, 350);

    return () => {
      window.removeEventListener('resize', checkOverflow);
      window.clearTimeout(timer);
    };
  }, [checkOverflow]);

  const calendarTheme = isSpace
    ? {
        light: ['#141417', '#3F3F46', '#71717A', '#A1A1AA', '#F4F4F5'],
        dark: ['#141417', '#3F3F46', '#71717A', '#A1A1AA', '#F4F4F5'],
      }
    : isJunglee
      ? {
          light: ['#ECEBE4', '#C2B8A3', '#8A9A86', '#4B5842', '#2D3A29'],
          dark: ['#ECEBE4', '#C2B8A3', '#8A9A86', '#4B5842', '#2D3A29'],
        }
      : isHalloween
        ? {
            light: ['#1A1A1A', '#5C2604', '#A34300', '#DE5D07', '#FF7518'],
            dark: ['#1A1A1A', '#5C2604', '#A34300', '#DE5D07', '#FF7518'],
          }
        : isComic
          ? {
              light: ['#F0F0F0', '#D9D9D9', '#888888', '#B58B32', '#D9B45B'],
              dark: ['#F0F0F0', '#D9D9D9', '#888888', '#B58B32', '#D9B45B'],
            }
          : {
              light: ['#EFEFEF', '#9BE9A8', '#40C463', '#30A14E', '#216E39'],
              dark: ['#EFEFEF', '#9BE9A8', '#40C463', '#30A14E', '#216E39'],
            };

  const cardSurface = isSpace
    ? 'space-shape-brackets border border-white/15 bg-[#111114] text-[#F4F4F5] hover:border-white'
    : isComic
      ? 'border-2 border-[#171717] bg-[#FFFFFF] text-[#171717] shadow-[6px_6px_0px_#D9B45B]'
      : isHalloween
        ? 'border-2 border-black bg-[#0E0E0E] text-[#F5F5F5] shadow-[6px_6px_0px_#FF7518] hover:border-[#FF7518]'
        : isJunglee
          ? 'border-2 border-[#2D3A29] bg-[#FBFBF8] text-[#1A1A1A] shadow-[6px_6px_0px_#8A9A86] hover:border-[#4B5842]'
          : 'border-2 border-black bg-white text-black shadow-[6px_6px_0px_rgba(0,0,0,1)]';

  const headerDivider = isSpace
    ? 'border-white/12'
    : isComic
      ? 'border-[#171717]/15'
      : isHalloween
        ? 'border-[#FF7518]/25'
        : isJunglee
          ? 'border-[#2D3A29]/15'
          : 'border-black/15';

  const badgeIconStyle = isSpace
    ? 'bg-[#08080A] text-[#F4F4F5] border-white/25'
    : isComic
      ? 'bg-[#171717] text-[#D9B45B] border-[#171717]'
      : isHalloween
        ? 'bg-[#1A1A1A] text-[#FF7518] border-[#FF7518]'
        : isJunglee
          ? 'bg-[#2D3A29] text-[#FBFBF8] border-[#2D3A29]'
          : 'bg-black text-white border-black';

  const handleLinkStyle = isSpace
    ? 'border-white/25 bg-[#08080A] text-[#F4F4F5] hover:bg-[#F4F4F5] hover:text-[#08080A] hover:border-[#F4F4F5]'
    : isComic
      ? 'border-[#171717] bg-[#F5F5F5] text-[#171717] hover:bg-[#D9B45B]'
      : isHalloween
        ? 'border-[#FF7518]/70 bg-[#161616] text-[#FF7518] hover:bg-[#FF7518] hover:text-black'
        : isJunglee
          ? 'border-[#2D3A29]/45 bg-[#F3F5F0] text-[#2D3A29] hover:bg-[#2D3A29] hover:text-[#FBFBF8]'
          : 'border-black bg-white text-black hover:bg-black hover:text-white';

  return (
    <div className="w-full max-w-5xl mx-auto">
      <style>{`
        .gh-minimal-scroll {
          scrollbar-width: thin;
          scrollbar-color: ${
            isSpace
              ? '#A1A1AA transparent'
              : isJunglee
                ? '#8A9A86 transparent'
                : isHalloween
                  ? '#FF7518 transparent'
                  : isComic
                    ? '#D9B45B transparent'
                    : '#171717 transparent'
          };
        }
        .gh-minimal-scroll::-webkit-scrollbar {
          height: 5px;
        }
        .gh-minimal-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .gh-minimal-scroll::-webkit-scrollbar-thumb {
          background: ${
            isSpace
              ? '#A1A1AA'
              : isJunglee
                ? '#8A9A86'
                : isHalloween
                  ? '#FF7518'
                  : isComic
                    ? '#D9B45B'
                    : '#171717'
          };
          border-radius: 0px;
        }
        .gh-minimal-scroll svg rect {
          transition: opacity 160ms ease;
        }
        .gh-minimal-scroll svg rect:hover {
          opacity: 0.78;
        }
      `}</style>

      <div
        className={`p-5 sm:p-7 md:p-8 transition-colors duration-300 rounded-none ${cardSurface}`}
      >
        {/* Single Minimalist Header */}
        <div
          className={`flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b ${headerDivider}`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 border shrink-0 ${badgeIconStyle}`}>
              <Github className="w-4 h-4" />
            </div>
            <div>
              <h3
                className={`font-mono text-sm sm:text-base font-black uppercase tracking-wider ${
                  isSpace
                    ? 'text-[#F4F4F5]'
                    : isHalloween
                      ? 'text-white'
                      : 'text-[#171717]'
                }`}
              >
                Contribution Graph
              </h3>
              <p
                className={`font-mono text-[11px] mt-0.5 ${
                  isSpace
                    ? 'text-[#A1A1AA]'
                    : isHalloween
                      ? 'text-[#A0A0A0]'
                      : isComic
                        ? 'text-[#666666]'
                        : isJunglee
                          ? 'text-[#4B5842]/80'
                          : 'text-black/55'
                }`}
              >
                Last 12 months of public commits
              </p>
            </div>
          </div>

          <a
            href="https://github.com/VARA4u-tech"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={playHover}
            onClick={playClick}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 border font-mono text-[11px] font-bold uppercase tracking-wider transition-colors duration-200 ${handleLinkStyle}`}
          >
            <span>@VARA4u-tech</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Clean Uncluttered Calendar */}
        <div
          ref={scrollRef}
          className="gh-minimal-scroll w-full overflow-x-auto pb-2"
        >
          <div className="min-w-[700px] flex justify-start md:justify-center">
            <GitHubCalendar
              username="VARA4u-tech"
              colorScheme={isHalloween || isSpace ? 'dark' : 'light'}
              style={{
                fontFamily: 'monospace',
                width: '100%',
              }}
              theme={calendarTheme}
              blockRadius={isJunglee ? 2 : isComic ? 0 : 1}
              blockSize={11}
              blockMargin={3.5}
              fontSize={11}
            />
          </div>
        </div>

        {/* Subtle Mobile Scroll Hint (hidden on desktop where full year fits) */}
        {isOverflowing && (
          <p
            className={`mt-2 text-right font-mono text-[10px] uppercase tracking-widest md:hidden ${
              isSpace
                ? 'text-[#A1A1AA]'
                : isHalloween
                  ? 'text-[#888888]'
                  : isJunglee
                    ? 'text-[#4B5842]/70'
                    : 'text-black/45'
            }`}
          >
            Swipe horizontally →
          </p>
        )}
      </div>
    </div>
  );
};

export default GithubGraph;
