import { useState, useRef, useCallback, useEffect } from 'react';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from './ui/badge';
import { playClick, playHover } from '@/hooks/useSoundEffects';
import { gsap } from '@/lib/gsap';
import { useGSAPContext } from '@/hooks/useGSAPContext';
import {
  useHalloween,
  useComic,
  useJunglee,
  useSpace,
} from '@/context/ThemeContext';

interface Project {
  title: string;
  isNew?: boolean;
  badge?: string;
  tagline?: string;
  description: string;
  tags: string[];
  categories: { key: string; label: string }[];
  githubUrl: string;
  liveUrl?: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

type HoverZone = 'left' | 'right' | null;

interface CursorPos {
  x: number;
  y: number;
}

export const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const { isHalloween } = useHalloween();
  const { isComic } = useComic();
  const { isJunglee } = useJunglee();
  const { isSpace } = useSpace();
  const [hoverZone, setHoverZone] = useState<HoverZone>(null);
  const [cursorPos, setCursorPos] = useState<CursorPos>({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false,
  );
  const cardRef = useRef<HTMLDivElement>(null);

  // Track breakpoint for tag count — avoids reading window during render
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useGSAPContext(
    () => {
      if (!cardRef.current) return;

      // Subtle parallax for the background number
      gsap.to(cardRef.current.querySelector('.parallax-number'), {
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    },
    cardRef,
    [],
  );

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const midpoint = rect.width / 2;
    const newZone: HoverZone = x < midpoint ? 'left' : 'right';

    setCursorPos({ x, y });
    setHoverZone((prev) => (prev !== newZone ? newZone : prev));
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHoverZone(null);
  }, []);

  const hasLive = Boolean(project.liveUrl);

  const handleZoneClick = (zone: HoverZone) => {
    if (!zone) return;
    playClick();
    if (zone === 'left') {
      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
    } else if (zone === 'right' && project.liveUrl) {
      window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
    }
  };

  // Determine badge config based on zone
  const isSource = hoverZone === 'left' || (hoverZone === 'right' && !hasLive);

  return (
    <div
      ref={cardRef}
      className="project-card-wrapper w-full h-full relative"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={playHover}
      style={{ cursor: hoverZone ? 'none' : 'default' }}
    >
      <div
        className={[
          'group w-full h-full relative px-5 py-8 md:px-6 md:py-10 flex flex-col justify-between transition-all duration-200 ease-out rounded-none min-h-[420px] md:min-h-[480px]',
          isSpace
            ? 'space-shape-chamfer-card text-[#F4F4F5] hover:-translate-y-1.5 active:translate-y-0'
            : isComic
              ? 'border-2 comic-panel-white'
              : isHalloween
                ? 'border-2 border-black bg-white shadow-brutal-3d hover:border-[#FF7518] hover:shadow-[8px_8px_0px_0px_#FF7518] hover:-translate-x-2 hover:-translate-y-2 active:translate-x-1 active:translate-y-1 active:!shadow-none'
                : isJunglee
                  ? 'border-2 border-black bg-white shadow-brutal-3d hover:border-[#4B5842] hover:shadow-[8px_8px_0px_0px_#4B5842] hover:-translate-x-2 hover:-translate-y-2 active:translate-x-1 active:translate-y-1 active:!shadow-none'
                  : 'border-2 border-black bg-white shadow-brutal-3d hover:shadow-brutal-3d-hover hover:-translate-x-2 hover:-translate-y-2 active:translate-x-1 active:translate-y-1 active:!shadow-none',
        ].join(' ')}
        onClick={() => handleZoneClick(hoverZone)}
      >
        {/* 3D extruded chamfer back-slab (Space mode only) */}
        {isSpace && (
          <span aria-hidden="true" className="space-3d-slab-chamfer" />
        )}

        {/* Parallax Background Number Container */}
        <div
          className={`absolute inset-0 overflow-hidden pointer-events-none z-0 ${
            isSpace ? 'space-clip-chamfer-inner' : ''
          }`}
        >
          <div
            className={`parallax-number absolute -right-4 -bottom-20 text-[14rem] font-black transition-all duration-500 leading-none select-none ${
              isSpace
                ? 'text-white/[0.04] group-hover:text-white/[0.08] group-hover:scale-105'
                : isComic
                  ? 'text-[#171717]/[0.05] group-hover:text-[#B58B32]/[0.14] group-hover:scale-105'
                  : isJunglee
                    ? 'text-[#4B5842]/[0.06] group-hover:text-[#4B5842]/[0.12] group-hover:scale-105'
                    : 'text-black/[0.03] group-hover:text-black/[0.06] group-hover:scale-105'
            }`}
          >
            {(index + 1).toString().padStart(2, '0')}
          </div>
        </div>

        {/* CRT pixel scanline overlay */}
        <div aria-hidden="true" className="pixel-scanline-overlay z-0" />

        {/* Subtle half-zone tint */}
        <div
          aria-hidden="true"
          className="zone-half-tint z-0"
          style={{
            background:
              hoverZone === 'left'
                ? isSpace
                  ? 'linear-gradient(to right, rgba(255,255,255,0.04) 0%, transparent 100%)'
                  : 'linear-gradient(to right, rgba(23,23,23,0.04) 0%, transparent 100%)'
                : hoverZone === 'right'
                  ? isSpace
                    ? 'linear-gradient(to left, rgba(255,255,255,0.06) 0%, transparent 100%)'
                    : isComic
                      ? 'linear-gradient(to left, rgba(217,180,91,0.12) 0%, transparent 100%)'
                      : 'linear-gradient(to left, rgba(10,10,30,0.06) 0%, transparent 100%)'
                  : 'transparent',
            transition: 'background 0.3s ease',
          }}
        />

        {/* Cursor-following badge */}
        <AnimatePresence>
          {hoverZone && (
            <motion.div
              key={hoverZone}
              aria-hidden="true"
              className={`cursor-zone-badge ${isSource ? 'badge-source' : 'badge-live'}`}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.15, ease: 'easeOut' as const }}
              style={{
                left: cursorPos.x,
                top: cursorPos.y,
              }}
            >
              {isSource ? (
                <>
                  <Github className="badge-icon" strokeWidth={1.8} />
                  <span className="badge-label">Source Code</span>
                </>
              ) : (
                <>
                  <ArrowUpRight className="badge-icon" strokeWidth={1.8} />
                  <span className="badge-label">Live Demo</span>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Zone split indicator lines */}
        {hoverZone && (
          <div aria-hidden="true" className="zone-split-line z-0" />
        )}

        {/* "Latest Work" / Featured Archive badge */}
        {(project.badge || project.isNew) && (
          <div
            className={`absolute -top-3 right-2 md:-right-3 px-2.5 py-1 text-[8px] md:text-[9px] font-black uppercase tracking-widest z-20 transition-transform whitespace-nowrap ${
              isSpace
                ? 'border border-white/60 bg-[#08080A] text-[#F4F4F5]'
                : isComic
                  ? 'border-2 border-[#D9B45B] bg-[#171717] text-[#D9B45B] shadow-[3px_3px_0px_#B58B32]'
                  : isJunglee
                    ? 'border-2 border-black bg-black text-[#8A9A86] shadow-[3px_3px_0px_#4B5842] rotate-0 md:rotate-3 hover:rotate-0 origin-top-right'
                    : 'border-2 border-black bg-black text-white rotate-0 md:rotate-3 hover:rotate-0 origin-top-right'
            }`}
          >
            {isJunglee ? '🎋 ' : isHalloween ? '🎃 ' : ''}
            {isComic && project.isNew
              ? '◆ FEATURED ISSUE'
              : project.badge || 'Latest Work'}
          </div>
        )}

        {/* ── Card Content ── */}
        <div className="relative z-10">
          {/* Comic Archival Plate Header Strip */}
          {isComic && (
            <div className="w-full flex items-center justify-between px-2.5 py-1 mb-4 border border-[#171717] bg-[#D9D9D9] text-[#171717] font-mono text-[9px] font-bold uppercase tracking-widest">
              <span className="flex items-center gap-1.5">
                <span className="text-[#B58B32]">◆</span>
                <span>ARCHIVE #{String(index + 1).padStart(2, '0')}</span>
              </span>
              <span className="text-[#171717]/70">EDITION 2026</span>
            </div>
          )}

          {/* Category dots */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.categories.map((cat) => (
              <span
                key={cat.key}
                title={cat.label}
                className={`font-mono text-[9px] uppercase tracking-widest px-1.5 py-0.5 border ${
                  isSpace
                    ? 'border-white/15 bg-white/[0.04] text-[#A1A1AA]'
                    : isComic
                      ? 'border-[#171717] bg-[#FFFFFF] text-[#171717] font-bold'
                      : isJunglee
                        ? 'border-black/15 bg-black/5 text-foreground/70'
                        : 'border-black/10 bg-black/4 text-foreground/50'
                }`}
              >
                {cat.label}
              </span>
            ))}
          </div>

          <div
            className={`flex justify-between items-start ${project.tagline ? 'mb-2' : 'mb-6'}`}
          >
            <h3
              className={`font-black leading-tight text-xl transition-colors duration-200 ${
                isSpace
                  ? 'text-[#F4F4F5] group-hover:text-white'
                  : isComic
                    ? 'text-[#171717] group-hover:text-[#B58B32]'
                    : isJunglee
                      ? 'text-foreground group-hover:text-[#4B5842]'
                      : 'text-foreground'
              }`}
            >
              {project.title}
            </h3>
          </div>

          {project.tagline && (
            <p
              className={`font-mono text-[10px] md:text-xs font-bold mb-4 uppercase tracking-widest ${
                isSpace
                  ? 'text-[#A1A1AA]'
                  : isComic
                    ? 'text-[#888888]'
                    : isJunglee
                      ? 'text-foreground/60'
                      : 'text-foreground/50'
              }`}
            >
              {project.tagline}
            </p>
          )}

          <p
            className={`mb-6 md:mb-8 leading-relaxed text-xs line-clamp-4 md:line-clamp-6 ${
              isSpace
                ? 'text-[#D4D4D8] font-normal'
                : isComic
                  ? 'text-[#171717]/85 font-normal'
                  : 'body-text font-normal text-foreground/80'
            }`}
          >
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-5 md:mb-6">
            {project.tags.slice(0, isMobile ? 5 : 8).map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className={`font-mono text-[9px] font-bold px-2 py-0.5 rounded-none transition-colors duration-200 ${
                  isSpace
                    ? 'border border-white/15 bg-white/[0.04] text-[#D4D4D8] group-hover:bg-[#F4F4F5] group-hover:text-[#08080A] group-hover:border-[#F4F4F5]'
                    : isComic
                      ? 'border border-[#888888] bg-[#D9D9D9] text-[#171717] group-hover:border-[#171717] group-hover:bg-[#171717] group-hover:text-[#D9B45B]'
                      : isJunglee
                        ? 'border border-black/15 bg-black/5 text-foreground group-hover:bg-black group-hover:text-[#8A9A86] group-hover:border-[#4B5842]'
                        : 'border border-black/5 bg-black/5 group-hover:bg-black group-hover:text-white'
                }`}
              >
                {tag}
              </Badge>
            ))}
            {project.tags.length > 8 && (
              <span
                className={`text-[9px] font-bold ${
                  isSpace
                    ? 'text-[#A1A1AA]'
                    : isComic
                      ? 'text-[#888888]'
                      : isJunglee
                        ? 'text-[#4B5842]'
                        : 'opacity-30'
                }`}
              >
                +{project.tags.length - 8}
              </span>
            )}
          </div>
        </div>

        {/* ── Mobile / Touch: fallback buttons ── */}
        <div className="mobile-action-buttons mt-auto flex gap-3 relative z-10">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.stopPropagation();
              playClick();
            }}
            aria-label={`View ${project.title} source code on GitHub`}
            className={`mobile-card-btn transition-all duration-200 active:scale-95 ${
              isSpace
                ? 'border border-white/25 bg-[#08080A] text-[#F4F4F5] hover:border-white hover:bg-white/[0.08]'
                : isComic
                  ? 'border-[#171717] bg-[#FFFFFF] text-[#171717] font-bold hover:bg-[#D9D9D9]'
                  : isJunglee
                    ? 'border-black bg-white text-foreground hover:bg-black hover:text-[#8A9A86] hover:border-[#4B5842]'
                    : 'border-black bg-white text-foreground hover:bg-black hover:text-white'
            }`}
          >
            <Github className="w-4 h-4 flex-shrink-0" />
            <span>Source</span>
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.stopPropagation();
                playClick();
              }}
              aria-label={`View ${project.title} live demo`}
              className={`mobile-card-btn transition-all duration-200 active:scale-95 ${
                isSpace
                  ? 'border border-[#F4F4F5] bg-[#F4F4F5] text-[#08080A] hover:bg-[#08080A] hover:text-[#F4F4F5] hover:border-white'
                  : isComic
                    ? 'border-[#171717] bg-[#D9B45B] text-[#171717] font-black shadow-[3px_3px_0px_#B58B32] hover:bg-[#B58B32]'
                    : isJunglee
                      ? 'border-black bg-black text-white hover:bg-white hover:text-[#4B5842] hover:border-[#4B5842] shadow-[3px_3px_0px_#4B5842]'
                      : 'border-black bg-black text-white hover:bg-white hover:text-black'
              }`}
            >
              <ExternalLink className="w-4 h-4 flex-shrink-0" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
