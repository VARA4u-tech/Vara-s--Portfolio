import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  type Variants,
} from 'framer-motion';
import { playClick, playHover } from '@/hooks/useSoundEffects';
import { useScrambleText } from '@/hooks/useScrambleText';
import {
  Github,
  Linkedin,
  Mail,
  ChevronDown,
  InstagramIcon,
  BookOpen,
  Eye,
  Download,
  Twitter,
} from 'lucide-react';
import Magnetic from './Magnetic';
import { PROFILE, SOCIAL_LINKS } from '@/data/constants';
import { PROJECT_COUNT } from '@/data/projects';
import { gsap } from '@/lib/gsap';
import { useGSAPContext } from '@/hooks/useGSAPContext';
import { useMatrixRain } from '@/hooks/useMatrixRain';
import { useZenInkRain } from '@zen-private/useZenInkRain';
import { useParticleAssembly } from '@/hooks/useParticleAssembly';
import { useTypewriter } from '@/hooks/useTypewriter';
const ResumeModal = lazy(() => import('./ResumeModal'));
import { useTheme } from '@/context/ThemeContext';
import SpiderWeb from './halloween/SpiderWeb';
import GraveyardTrees from './halloween/GraveyardTrees';
import ComicBurst from './comic/ComicBurst';
import ComicSpeechBubble from './comic/ComicSpeechBubble';
import ComicActionLines from './comic/ComicActionLines';
import ZenBambooGrove from '@zen-private/ZenBambooGrove';
import ZenHeroDecor from '@zen-private/ZenHeroDecor';
import SpaceHeroDecor from '@space-private/SpaceHeroDecor';

const roles = [
  'Full Stack Developer',
  'React.js Engineer',
  'MERN Stack Builder',
  'AI Systems Developer',
];

// Computed once at module load — never changes during the session
const BUILD_DATE = new Date().toISOString().split('T')[0];

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  github: Github,
  linkedin: Linkedin,
  instagram: InstagramIcon,
  blog: BookOpen,
  email: Mail,
  x: Twitter,
};

const HeroSection = () => {
  const { isHalloween, isComic, isJunglee, isSpace } = useTheme();
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const assembleCanvasRef = useRef<HTMLCanvasElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const hasMountedRef = useRef(false);
  const [zenRoleIndex, setZenRoleIndex] = useState(0);

  // Scramble for hero name — fires after pixel assembly settles
  const { ref: scrambleLine1Ref, scramble: scrambleLine1 } =
    useScrambleText<HTMLDivElement>({ duration: 600, fps: 30 });
  const { ref: scrambleLine2Ref, scramble: scrambleLine2 } =
    useScrambleText<HTMLDivElement>({ duration: 500, fps: 30 });

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  // ── Pixel Particle Assembly — hero name flies in from screen edges ──
  // Disabled in Zen Botanical (calm ink-reveal) & Space (optical aperture lock)
  useParticleAssembly(
    assembleCanvasRef,
    nameRef,
    scrambleLine1,
    scrambleLine2,
    !isJunglee && !isSpace,
  );

  // Calm crossfading / telemetry-roll role cycle for Zen Botanical & Space
  useEffect(() => {
    if (!isJunglee && !isSpace) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(
      () => {
        setZenRoleIndex((prev) => (prev + 1) % roles.length);
      },
      isSpace ? 3600 : 4200,
    );
    return () => clearInterval(id);
  }, [isJunglee, isSpace]);

  // ── GSAP Hero Entrance Timeline ──
  useGSAPContext(
    () => {
      const isMobileOrTablet = window.innerWidth <= 1024;
      const isInitialLoad = !hasMountedRef.current;
      hasMountedRef.current = true;

      // Respect reduced motion immediately
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(
          '.zen-hero-badge, .gsap-name-line, .gsap-role, .gsap-tag, .gsap-social, .gsap-resume, .gsap-corner, .gsap-chevron',
          { opacity: 1, y: 0, scale: 1 },
        );
        return;
      }

      // ── ZEN BOTANICAL: Unhurried ink-on-washi entrance ────────────────────────
      // Pure GPU-composited transforms & opacity only (no heavy blur filters).
      // Valid GSAP eases ('power2.out', 'sine.out'). Immediate when switching themes.
      if (isJunglee) {
        const zenDelay = isInitialLoad ? (isMobileOrTablet ? 0.35 : 0.9) : 0.08;
        const tl = gsap.timeline({ delay: zenDelay });

        // ① Lead badge settles softly
        tl.fromTo(
          '.zen-hero-badge',
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: 'power2.out',
            force3D: true,
          },
        );

        // ② Name lines — calm ink emergence, gentle upward settle
        tl.fromTo(
          '.gsap-name-line',
          { opacity: 0, y: 14, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.24,
            duration: 1.15,
            ease: 'power2.out',
            force3D: true,
            clearProps: 'transform',
          },
          '-=0.65',
        );

        // ③ Role subtitle — breathes into place
        tl.fromTo(
          '.gsap-role',
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'sine.out', force3D: true },
          '-=0.7',
        );

        // ④ Tech tags — unhurried ripple across the row
        tl.fromTo(
          '.gsap-tag',
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.07,
            duration: 0.75,
            ease: 'power2.out',
            force3D: true,
            clearProps: 'opacity,transform',
          },
          '-=0.5',
        );

        // ⑤ Social icons — quiet group rise
        tl.fromTo(
          '.gsap-social',
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.06,
            duration: 0.7,
            ease: 'power2.out',
            force3D: true,
            clearProps: 'transform',
          },
          '-=0.45',
        );

        // ⑥ Resume CTAs
        tl.fromTo(
          '.gsap-resume',
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power2.out',
            force3D: true,
          },
          '-=0.4',
        );

        // ⑦ Corner metadata & scroll indicator
        tl.fromTo(
          '.gsap-corner, .gsap-chevron',
          { opacity: 0 },
          { opacity: 1, stagger: 0.12, duration: 1.0, ease: 'sine.out' },
          '-=0.55',
        );

        return;
      }

      // ── SPACE: Optical Aperture Wipe & Telemetry Lock ─────────────────────────
      if (isSpace) {
        const spaceDelay = isInitialLoad ? (isMobileOrTablet ? 0.2 : 0.45) : 0.05;
        const tl = gsap.timeline({ delay: spaceDelay });

        // ① Headline lines sweep in from opposing horizons + settle
        const lines = heroRef.current?.querySelectorAll<HTMLElement>(
          '.gsap-name-line',
        );
        if (lines && lines.length >= 2) {
          tl.fromTo(
            lines[0],
            {
              clipPath: 'inset(0 100% 0 0)',
              webkitClipPath: 'inset(0 100% 0 0)',
              x: -16,
              opacity: 0.2,
            },
            {
              clipPath: 'inset(0 0% 0 0)',
              webkitClipPath: 'inset(0 0% 0 0)',
              x: 0,
              opacity: 1,
              duration: 0.95,
              ease: 'power3.out',
              force3D: true,
              clearProps: 'clipPath,webkitClipPath,transform,opacity',
              onStart: () => {
                setTimeout(scrambleLine1, 140);
              },
            },
            0,
          );
          tl.fromTo(
            lines[1],
            {
              clipPath: 'inset(0 0 0 100%)',
              webkitClipPath: 'inset(0 0 0 100%)',
              x: 16,
              opacity: 0.2,
            },
            {
              clipPath: 'inset(0 0 0 0%)',
              webkitClipPath: 'inset(0 0 0 0%)',
              x: 0,
              opacity: 1,
              duration: 0.95,
              ease: 'power3.out',
              force3D: true,
              clearProps: 'clipPath,webkitClipPath,transform,opacity',
              onStart: () => {
                setTimeout(scrambleLine2, 220);
              },
            },
            0.12,
          );
        }

        // ② Role telemetry bar slides up with crisp tracking settle
        tl.fromTo(
          '.gsap-role',
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform',
          },
          0.35,
        );

        // ③ Tech chips lock in left-to-right via clip-path sweep
        tl.fromTo(
          '.gsap-tag',
          {
            clipPath: 'inset(0 100% 0 0)',
            webkitClipPath: 'inset(0 100% 0 0)',
            y: 6,
            opacity: 0,
          },
          {
            clipPath: 'inset(0 0% 0 0)',
            webkitClipPath: 'inset(0 0% 0 0)',
            y: 0,
            opacity: 1,
            stagger: 0.055,
            duration: 0.55,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'clipPath,webkitClipPath,transform,opacity',
          },
          0.42,
        );

        // ④ Social hardware tiles dock downward with zero bounce
        tl.fromTo(
          '.gsap-social',
          { opacity: 0, scale: 1.12, y: -6 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            stagger: 0.05,
            duration: 0.48,
            ease: 'power2.out',
            force3D: true,
            clearProps: 'transform,opacity',
          },
          0.55,
        );

        // ⑤ Resume CTAs & corners
        tl.fromTo(
          '.gsap-resume',
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform',
          },
          0.62,
        );

        tl.fromTo(
          '.gsap-corner, .gsap-chevron',
          { opacity: 0, y: -5 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'transform',
          },
          0.5,
        );

        return;
      }

      // ── ALL OTHER THEMES: Original punchy timeline ────────────────────────────
      const tl = gsap.timeline({ delay: isMobileOrTablet ? 0.4 : 1.65 });

      tl.from('.gsap-role', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: 'power3.out',
      });

      tl.from(
        '.gsap-tag',
        {
          opacity: 0,
          y: 18,
          stagger: 0.07,
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        },
        '-=0.3',
      );

      tl.from(
        '.gsap-social',
        {
          opacity: 0,
          scale: 0,
          stagger: 0.08,
          duration: 0.5,
          ease: 'back.out(2)',
        },
        '-=0.2',
      );

      tl.from(
        '.gsap-resume',
        { opacity: 0, y: 30, duration: 0.6, ease: 'power3.out' },
        '-=0.3',
      );

      tl.from(
        '.gsap-corner',
        {
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power2.out',
        },
        '-=0.5',
      );

      tl.from('.gsap-chevron', { opacity: 0, y: -10, duration: 0.6 }, '-=0.3');
    },
    heroRef,
    [isJunglee, isSpace],
  );

  // Typewriter effect
  const { displayText, cursorVisible } = useTypewriter(roles);

  // Matrix-style rain effect — disabled in Zen Botanical & Space themes
  useMatrixRain(canvasRef, !isJunglee && !isSpace);

  // Zen pond ripples & mist — takes over the canvas in Zen Botanical mode
  useZenInkRain(canvasRef, isJunglee);

  // Keep itemVariants for any remaining Framer Motion elements
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number],
      },
    },
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="min-h-screen flex flex-col justify-center items-center relative px-6 overflow-hidden pb-12"
    >
      {/* Background canvas: matrix rain (classic/halloween/comic) OR zen ink rain */}
      <motion.canvas
        ref={canvasRef}
        style={{ y: y1 }}
        className={`absolute inset-0 z-0 pointer-events-none ${
          isJunglee ? 'opacity-100' : 'opacity-60 matrix-rain-canvas'
        }`}
        aria-hidden="true"
      />

      {/* Pixel particle assembly canvas — full screen, above everything briefly */}
      <canvas
        ref={assembleCanvasRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 50,
          pointerEvents: 'none',
        }}
      />

      {/* Halloween corner spider webs */}
      {isHalloween && (
        <div className="pointer-events-none">
          <SpiderWeb position="top-left" size={130} />
          <SpiderWeb position="top-right" size={140} />
        </div>
      )}

      {/* Zen Botanical hero decorations: Ensō circle + ink branches + reed horizon */}
      <ZenHeroDecor />

      {/* Monochrome line-art ringed planet with scroll parallax & ring tilt */}
      <SpaceHeroDecor />

      {/* Top-left code comment — positioned cleanly below navbar with zero headline overlap */}
      <div className="gsap-corner absolute top-16 lg:top-20 left-4 md:left-8 xl:left-12 z-10 hidden xl:block pointer-events-none">
        <p className="font-mono text-[11px] text-foreground/90 leading-snug font-medium">
          // portfolio.tsx
          <br />
          // version: 3.0.0
          <br />
          // status: production
          <br />
          // last_build: {BUILD_DATE}
          {isHalloween && (
            <>
              <br />
              <span className="text-[#FF7518] font-bold">
                // edition: 🎃 halloween
              </span>
            </>
          )}
          {isComic && (
            <>
              <br />
              <span className="text-[#D9B45B] font-bold">
                // edition: 01 — retro comic press
              </span>
            </>
          )}
          {isJunglee && (
            <>
              <br />
              <span className="text-[#4B5842] font-bold">
                // edition: 🎋 zen botanical
              </span>
            </>
          )}
          {isSpace && (
            <>
              <br />
              <span className="text-[#A1A1AA] font-bold">
                // edition: celestial atlas
              </span>
            </>
          )}
        </p>
      </div>

      {/* Top-right line numbers */}
      <div className="gsap-corner absolute top-16 lg:top-20 right-4 md:right-8 xl:right-12 z-10 hidden xl:block pointer-events-none">
        <p className="font-mono text-[11px] text-foreground/80 leading-snug text-right font-medium">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="block">
              {String(i + 1).padStart(3, '0')}
            </span>
          ))}
        </p>
      </div>

      {/* Illustrated Comic Panels & Mustard Gold Action Lines with Subtle Scroll Parallax */}
      {isComic && (
        <motion.div
          style={{ y: y2 }}
          className="absolute inset-0 pointer-events-none z-0"
          aria-hidden="true"
        >
          <ComicActionLines opacity={0.34} />
        </motion.div>
      )}

      {/* Main content */}
      <div className="text-center relative z-10 pt-24 md:pt-28 lg:pt-32">
        {/* Minimalist Zen Botanical Lead */}
        {isJunglee && (
          <div className="mt-4 md:mt-6 mb-4 md:mb-5 flex items-center justify-center gap-2">
            <span className="zen-hero-badge px-3.5 py-1 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] border-2 border-[#2D3A29] bg-[#FBFBF8] text-[#1A1A1A] shadow-[3px_3px_0px_#8A9A86]">
              🎋 ZEN ARCHITECT // WABI-SABI ENGINEERING
            </span>
          </div>
        )}

        {/* Minimalist Comic Editorial Lead */}
        {isComic && (
          <div className="mt-4 md:mt-6 mb-6 md:mb-7 flex flex-wrap items-center justify-center gap-3">
            <ComicSpeechBubble tail="bottom-left" color="white">
              <span className="text-[#B58B32]">◆</span>
              <span>CODE ARCHITECT // FULL STACK &amp; AI</span>
            </ComicSpeechBubble>
            <ComicBurst
              text="VOL. 01"
              size={48}
              color="gold"
              rotate={0}
              interactive={false}
            />
          </div>
        )}
        {/* Name — GSAP animates each line */}
        <h1
          ref={nameRef}
          className="heading-brutal flex flex-col items-center overflow-hidden"
          style={{ fontSize: 'clamp(65px, 13vw, 140px)', lineHeight: 0.92 }}
        >
          <div
            ref={scrambleLine1Ref}
            className={`gsap-name-line ${
              isJunglee
                ? 'zen-name-line'
                : isSpace
                  ? 'space-hero-title text-[#F4F4F5]'
                  : `glitch-text ${isComic ? 'text-[#FFFFFF] drop-shadow-[3px_3px_0px_#888888]' : ''}`
            }`}
            data-text="Durga Vara"
          >
            Durga Vara
          </div>
          <div
            ref={scrambleLine2Ref}
            className={`gsap-name-line ${
              isJunglee
                ? 'zen-name-line text-[#4B5842]'
                : isSpace
                  ? 'space-hero-title'
                  : `glitch-text ${
                      isComic
                        ? 'text-[#D9B45B] drop-shadow-[3px_3px_0px_#B58B32]'
                        : ''
                    }`
            }`}
            data-text="Prasad."
          >
            <span
              className={
                isSpace
                  ? 'space-hollow-name'
                  : isComic
                    ? 'text-[#D9B45B]'
                    : isHalloween
                      ? 'text-[#FF7518]'
                      : isJunglee
                        ? 'text-[#4B5842]'
                        : 'text-foreground/20'
              }
            >
              Prasad.
            </span>
          </div>
        </h1>

        {/* Semantic accessibility & search engine subtitle */}
        <h2 className="sr-only">
          Pappuri Durga Vara Prasad – Full Stack Developer, React.js Engineer,
          MERN Stack Developer, and AI Engineer in India.
        </h2>

        {/* Role subtitle — breathing crossfade (Zen), slot-roll telemetry (Space), typewriter elsewhere */}
        <div
          className="gsap-role mt-6 h-8 flex items-center justify-center"
          aria-hidden="true"
        >
          {isSpace ? (
            <div className="inline-flex items-center gap-3 px-4 py-1.5 border border-white/15 bg-[#08080A]/90 backdrop-blur-[2px]">
              <span className="font-mono text-[10px] tabular-nums tracking-[0.26em] text-[#A1A1AA]">
                {String(zenRoleIndex + 1).padStart(2, '0')}
              </span>
              <span className="h-px w-4 bg-white/35 select-none" />
              <div className="min-w-[190px] sm:min-w-[220px] h-5 overflow-hidden flex items-center justify-center relative">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[zenRoleIndex]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{
                      duration: 0.42,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="font-mono text-[11px] sm:text-xs tracking-[0.22em] uppercase font-medium text-[#F4F4F5] whitespace-nowrap"
                  >
                    {roles[zenRoleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="h-px w-4 bg-white/35 select-none" />
              <span className="font-mono text-[10px] tabular-nums tracking-[0.2em] text-[#A1A1AA]/70">
                0{roles.length}
              </span>
            </div>
          ) : isJunglee ? (
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-6 bg-[#8A9A86]/70 select-none" />
              <div className="min-w-[200px] sm:min-w-[230px] flex justify-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[zenRoleIndex]}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{
                      duration: 0.75,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="font-mono text-xs md:text-sm tracking-[0.2em] font-medium text-[#2D3A29]/85"
                  >
                    {roles[zenRoleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="h-px w-6 bg-[#8A9A86]/70 select-none" />
            </div>
          ) : (
            <>
              <span
                className={`font-mono text-xs md:text-sm tracking-[0.2em] ${
                  isComic
                    ? 'text-[#D9B45B]'
                    : isHalloween
                      ? 'text-[#FF7518] font-bold'
                      : 'text-foreground/50'
                }`}
              >
                {'< '}
              </span>
              <span
                className={`font-mono text-xs md:text-sm tracking-[0.15em] font-medium ${
                  isComic ? 'text-[#FFFFFF]' : 'text-foreground/70'
                }`}
              >
                {displayText}
              </span>
              <span
                className={`font-mono text-xs md:text-sm ${
                  isComic
                    ? 'text-[#D9B45B]'
                    : isHalloween
                      ? 'text-[#FF7518]'
                      : 'text-foreground/70'
                } ${cursorVisible ? 'opacity-100' : 'opacity-0'}`}
              >
                |
              </span>
              <span
                className={`font-mono text-xs md:text-sm tracking-[0.2em] ${
                  isComic
                    ? 'text-[#D9B45B]'
                    : isHalloween
                      ? 'text-[#FF7518] font-bold'
                      : 'text-foreground/50'
                }`}
              >
                {' />'}
              </span>
            </>
          )}
        </div>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2.5 justify-center mt-8 max-w-lg mx-auto">
          {[
            'React.js',
            'TypeScript',
            'Node.js',
            'MERN Stack',
            'Generative AI',
            'Tailwind CSS',
          ].map((tech) => (
            <span
              key={tech}
              className={`gsap-tag inline-block px-3 py-1.5 font-mono text-xs border tracking-wider transition-all cursor-default rounded-none select-none ${
                isSpace
                  ? 'space-hero-tag-3d border-white/25 bg-[#111114] text-[#D4D4D8] font-medium hover:border-white hover:text-white'
                  : isComic
                    ? 'border-2 duration-200 border-[#FFFFFF] bg-[#D9D9D9] text-[#171717] font-bold shadow-[3px_3px_0px_#888888] hover:bg-[#D9B45B] hover:border-[#171717] hover:shadow-[4px_4px_0px_#B58B32] hover:-translate-y-0.5'
                    : isHalloween
                      ? 'border-2 duration-200 border-black/60 bg-white/80 text-foreground/90 font-bold hover:bg-black hover:text-[#FF7518] hover:border-[#FF7518]'
                      : isJunglee
                        ? 'border-2 duration-300 border-[#2D3A29]/45 bg-[#FBFBF8]/90 text-[#1A1A1A]/90 font-semibold shadow-[2px_2px_0px_#8A9A86] hover:bg-[#4B5842]/12 hover:text-[#2D3A29] hover:border-[#4B5842]'
                        : 'border-2 duration-200 border-foreground/40 text-foreground/80 font-bold hover:bg-foreground hover:text-background'
              }`}
              onMouseEnter={playHover}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Social links */}
        <div className="flex gap-4 justify-center mt-10">
          {SOCIAL_LINKS.map((link) => {
            const Icon = ICON_MAP[link.id];
            if (!Icon) return null;

            return (
              <div key={link.id} className="gsap-social">
                <Magnetic strength={isJunglee ? 0.18 : 0.3}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    onClick={playClick}
                    className={`group relative inline-flex items-center justify-center p-3 border transition-all rounded-none ${
                      isSpace
                        ? 'space-hero-social-3d border-white/25 bg-[#111114] text-[#F4F4F5] hover:bg-[#F4F4F5] hover:text-[#08080A] hover:border-[#F4F4F5]'
                        : isComic
                          ? 'border-2 duration-200 border-[#171717] bg-[#FFFFFF] text-[#171717] shadow-[4px_4px_0px_#B58B32] hover:bg-[#D9B45B] hover:shadow-[5px_5px_0px_#FFFFFF] hover:-translate-y-0.5'
                          : isHalloween
                            ? 'border-2 duration-200 border-black bg-white text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:border-[#FF7518] hover:bg-black hover:text-[#FF7518] hover:shadow-[4px_4px_0px_0px_#FF7518]'
                            : isJunglee
                              ? 'border-2 duration-300 border-[#2D3A29] bg-[#FBFBF8] text-[#1A1A1A] shadow-[4px_4px_0px_0px_#8A9A86] hover:border-[#2D3A29] hover:bg-[#2D3A29] hover:text-[#F5F4EF] hover:shadow-[4px_4px_0px_0px_#C2B8A3]'
                              : 'border-2 duration-200 border-black bg-white text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] hover:bg-black hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                </Magnetic>
              </div>
            );
          })}
        </div>

        {/* Resume buttons — View (opens modal) + Download */}
        <div
          className={`gsap-resume mt-10 flex flex-wrap items-center justify-center ${
            isSpace ? 'gap-5' : 'gap-3'
          }`}
        >
          {/* Primary: View Resume */}
          <Magnetic strength={isJunglee ? 0.06 : 0.1}>
            <button
              onClick={() => {
                playClick();
                setIsResumeOpen(true);
              }}
              aria-label="View resume PDF preview"
              className={`group relative inline-flex items-center gap-2 px-8 py-4 border text-sm font-black tracking-[0.2em] uppercase transition-all rounded-none ${
                isSpace
                  ? 'space-hero-cta-3d border-[#F4F4F5] bg-[#F4F4F5] text-[#08080A] hover:bg-[#08080A] hover:text-[#F4F4F5]'
                  : isComic
                    ? 'border-2 duration-200 border-[#FFFFFF] bg-[#D9B45B] text-[#171717] shadow-[5px_5px_0px_0px_#B58B32] hover:bg-[#B58B32] hover:shadow-[6px_6px_0px_0px_#FFFFFF] hover:-translate-y-0.5'
                    : isHalloween
                      ? 'border-2 duration-200 border-black bg-black text-white shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)] hover:bg-white hover:text-black hover:shadow-[8px_8px_0px_0px_#FF7518]'
                      : isJunglee
                        ? 'border-2 duration-300 border-[#1A1A1A] bg-[#2D3A29] text-[#F5F4EF] shadow-[6px_6px_0px_0px_#8A9A86] hover:bg-[#4B5842] hover:border-[#2D3A29] hover:shadow-[6px_6px_0px_0px_#C2B8A3]'
                        : 'border-2 duration-200 border-black bg-black text-white shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)] hover:bg-white hover:text-black hover:shadow-none'
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>View Resume</span>
            </button>
          </Magnetic>

          {/* Secondary: Direct Download */}
          <Magnetic strength={isJunglee ? 0.06 : 0.1}>
            <a
              href="/Durga_Vara_Prasad_Pappuri_Resume.pdf"
              download="Durga_Vara_Prasad_Pappuri_Resume.pdf"
              onClick={playClick}
              aria-label="Download resume as PDF"
              className={`group relative inline-flex items-center gap-2 px-6 py-4 border text-sm font-black tracking-[0.2em] uppercase transition-all rounded-none ${
                isSpace
                  ? 'space-hero-cta-ghost-3d border-white/30 bg-[#111114] text-[#F4F4F5] hover:border-white hover:bg-[#19191f]'
                  : isComic
                    ? 'border-2 duration-200 border-[#D9D9D9] bg-[#171717] text-[#FFFFFF] shadow-[5px_5px_0px_0px_#888888] hover:border-[#D9B45B] hover:text-[#D9B45B] hover:shadow-[6px_6px_0px_0px_#B58B32] hover:-translate-y-0.5'
                    : isHalloween
                      ? 'border-2 duration-200 border-black bg-white text-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-[#FF7518] hover:border-[#FF7518] hover:shadow-[8px_8px_0px_0px_#FF7518]'
                      : isJunglee
                        ? 'border-2 duration-300 border-[#2D3A29] bg-[#FBFBF8] text-[#1A1A1A] shadow-[6px_6px_0px_0px_#8A9A86] hover:bg-[#4B5842]/12 hover:text-[#2D3A29] hover:border-[#4B5842] hover:shadow-[6px_6px_0px_0px_#4B5842]'
                        : 'border-2 duration-200 border-black bg-white text-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)]'
              }`}
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Download</span>
            </a>
          </Magnetic>
        </div>
      </div>

      {/* Resume PDF Modal — lazy loaded on demand */}
      {isResumeOpen && (
        <Suspense fallback={null}>
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
            resumeUrl="/Durga_Vara_Prasad_Pappuri_Resume.pdf"
            downloadName="Durga_Vara_Prasad_Pappuri_Resume.pdf"
          />
        </Suspense>
      )}

      {/* Bottom-left info */}
      <div className="gsap-corner absolute bottom-10 left-6 md:left-10 z-10">
        <span className="text-foreground text-xs tracking-[0.2em] uppercase font-mono font-medium">
          {PROFILE.website}
        </span>
      </div>

      {/* Bottom-right stats */}
      <div className="gsap-corner absolute bottom-10 right-6 md:right-10 z-10 hidden md:block">
        <div className="font-mono text-xs text-foreground text-right leading-relaxed font-medium">
          <p>const experience = "1+ years";</p>
          <p>const projects = {PROJECT_COUNT};</p>
          <p>const passion = Infinity;</p>
        </div>
      </div>

      {/* Spooky Graveyard Trees at Hero Horizon (Halloween only) */}
      <GraveyardTrees variant="hero" />

      {/* Zen Bamboo Grove at Hero base (Zen Botanical only) */}
      <ZenBambooGrove variant="hero" />

      {/* Scroll indicator */}
      <div
        className="gsap-chevron absolute bottom-4 left-1/2 -translate-x-1/2 z-10"
        aria-hidden="true"
      >
        <ChevronDown
          className={`w-5 h-5 ${
            isSpace
              ? 'text-white/65 animate-bounce'
              : isComic
                ? 'text-[#D9B45B]'
                : isHalloween
                  ? 'text-[#FF7518] animate-bounce'
                  : isJunglee
                    ? 'text-[#4B5842] zen-chevron-breathe'
                    : 'text-foreground/60 animate-bounce'
          }`}
        />
      </div>
    </section>
  );
};

export default HeroSection;
