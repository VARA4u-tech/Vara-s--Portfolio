import { useRef, type ReactNode } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAPContext } from '@/hooks/useGSAPContext';
import { useScrambleText } from '@/hooks/useScrambleText';
import { useTheme } from '@/context/ThemeContext';
import ZenSectionAccent from '@zen-private/ZenSectionAccent';
import SpaceSectionAccent from '@space-private/SpaceSectionAccent';

interface SectionBlockProps {
  id: string;
  title: string;
  children: ReactNode;
}

const COMIC_CHAPTER_KICKERS: Record<string, string> = {
  about: '01 // ORIGIN & PHILOSOPHY',
  education: '02 // ACADEMIC FOUNDATIONS',
  experience: '03 // CAREER CHRONICLES',
  achievements: '04 // CERTIFICATES & HONORS',
  projects: '05 // SELECTED ARCHIVE',
  skills: '06 // TECHNICAL ARSENAL',
  contact: '07 // DIRECT SIGNAL',
};

const SectionBlock = ({ id, title, children }: SectionBlockProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { isComic, isHalloween, isJunglee, isSpace } = useTheme();
  const { ref: titleRef, scramble } = useScrambleText<HTMLHeadingElement>({
    duration: 750,
    fps: 28,
  });

  useGSAPContext(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const titleEl = section.querySelector<HTMLElement>('.gsap-section-title');
      if (!titleEl) return;

      if (isSpace) {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          gsap.set(titleEl, {
            opacity: 1,
            x: 0,
            clipPath: 'none',
            webkitClipPath: 'none',
          });
          return;
        }
        // Space: horizontal telemetry scan-wipe + precision optical settle
        gsap.fromTo(
          titleEl,
          {
            clipPath: 'inset(0 100% 0 0)',
            webkitClipPath: 'inset(0 100% 0 0)',
            x: -18,
            opacity: 0.25,
          },
          {
            clipPath: 'inset(0 0% 0 0)',
            webkitClipPath: 'inset(0 0% 0 0)',
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'clipPath,webkitClipPath,transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
              onEnter: () => {
                setTimeout(scramble, 150);
              },
            },
          },
        );
        return;
      }

      // Section title — masked slide-up + triggers scramble
      // Zen: slower, softer ease — ink emerging on paper, not snapping into view
      gsap.fromTo(
        titleEl,
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: isJunglee ? 1.6 : 1.2,
          ease: isJunglee ? 'power2.out' : 'expo.out',
          force3D: true,
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            once: true, // we trigger it only once as requested
            onEnter: () => {
              // Fire scramble 200ms after slide starts
              setTimeout(scramble, 200);
            },
          },
        },
      );
    },
    sectionRef,
    [id, isJunglee, isSpace],
  );

  const kicker = COMIC_CHAPTER_KICKERS[id];

  return (
    <section
      ref={sectionRef}
      id={id}
      className="relative max-w-6xl mx-auto px-6 py-16 md:py-32"
    >
      {isComic && kicker && (
        <div className="mb-4">
          <span className="comic-editorial-kicker">
            <span className="text-[#D9B45B]">◆</span>
            <span>{kicker}</span>
          </span>
        </div>
      )}

      <div className="overflow-hidden mb-12">
        <h2
          ref={titleRef}
          className="gsap-section-title section-title pb-2 inline-block"
        >
          {title}
          <span
            className={
              isSpace
                ? 'text-white/45'
                : isHalloween
                  ? 'text-[#FF7518]'
                  : isJunglee
                    ? 'text-[#4B5842]'
                    : ''
            }
          >
            .
          </span>
        </h2>
        {isHalloween && (
          <div aria-hidden="true" className="mt-2 flex items-center gap-1.5">
            <span className="h-1 w-12 bg-[#FF7518]" />
            <span className="h-1 w-2 bg-black" />
          </div>
        )}
        {isJunglee && (
          <div aria-hidden="true" className="mt-2 flex items-center gap-2">
            <span className="zen-section-rule h-px w-14 bg-[#4B5842] opacity-60" />
            <span className="text-[#8A9A86] text-[10px] font-mono opacity-70">
              ∿
            </span>
            <span className="zen-section-rule h-px w-6 bg-[#8A9A86] opacity-40" />
          </div>
        )}
        {isSpace && (
          <div aria-hidden="true" className="mt-2 flex items-center gap-2">
            <span className="h-px w-12 bg-white/60" />
            <span className="w-1.5 h-1.5 rounded-full border border-white/75" />
            <span className="h-px w-6 bg-white/20" />
          </div>
        )}
      </div>
      <div>{children}</div>
      <ZenSectionAccent sectionId={id} />
      <SpaceSectionAccent sectionId={id} />
    </section>
  );
};

export default SectionBlock;
