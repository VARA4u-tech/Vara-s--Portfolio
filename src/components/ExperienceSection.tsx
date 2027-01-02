import { useRef } from 'react';
import SectionBlock from './SectionBlock';
import { useTheme } from '@/context/ThemeContext';
import { gsap } from '@/lib/gsap';
import { useGSAPContext } from '@/hooks/useGSAPContext';

const experiences = [
  {
    role: 'Full-Stack Web Developer & AI Intern',
    company: 'Apprito Technologies Pvt. Ltd.',
    chapter: 'EP. 04',
    period: 'Jun 2026 – Present',
    description:
      'Running 5 types of testing (manual, functional, regression, UI/UX, and end-to-end) across modules of a cloud-based Hospital Management System (HMS), while writing test cases, test suites, and bug reports used by developers to resolve defects. Key contributions: ✦ Authored user handbooks for hospital staff onboarding ✦ Researched copyright, trademark, and patent options for the product ✦ Participated in Agile sprint reviews.',
  },
  {
    role: 'Frontend Developer (Freelance)',
    company: 'AOTMS LMS Portal',
    chapter: 'EP. 03',
    period: '08 Feb 2026 – 28 Apr 2026',
    description:
      '🚀 Freelance Project – Successfully architected and delivered an end-to-end, enterprise-grade Learning Management System. Engineered responsive interfaces and real-time state management using React, TypeScript, Node.js, Express, and MongoDB. Key milestones: ✦ Scalable modular frontend architecture ✦ Role-based dashboards ✦ High client satisfaction with zero post-launch regressions.',
  },
  {
    role: 'MERN Stack Developer (Freelance)',
    company: 'Academy of Tech Masters (AOTMS)',
    chapter: 'EP. 02',
    period: '23 Dec 2025 – 23 Jan 2026',
    description:
      '🚀 Freelance Project – Successfully delivered a real-world client portal using the MERN stack (MongoDB, Express, React, Node.js). Key milestones: ✦ Developing scalable API endpoints and UI modules ✦ Team collaboration and Git workflows ✦ Delivering production-grade features ahead of deadlines.',
  },
  {
    role: 'Generative AI & Prompt Engineering Intern',
    company: 'Blackbuck Engineers',
    chapter: 'EP. 01',
    period: 'May 2025 – Jul 2025',
    description:
      'Completed an intensive 120-hour internship focused on LLMs, structured Prompt Engineering, and Generative AI workflows. Developed domain expertise in prompt templating, fine-tuning task pipelines, and integrating intelligent agentic features into full-stack software applications.',
  },
];

const ExperienceSection = () => {
  const { isComic, isHalloween, isJunglee, isSpace, prefersReducedMotion } =
    useTheme();
  const listRef = useRef<HTMLDivElement>(null);
  const revealedRef = useRef<Set<number>>(new Set());

  useGSAPContext(
    () => {
      const container = listRef.current;
      if (!container) return;

      const isDesktop = window.matchMedia('(min-width: 768px)').matches;
      const items = container.querySelectorAll<HTMLElement>('.exp-item');

      items.forEach((item, idx) => {
        const rails = item.querySelectorAll<HTMLElement>('.exp-rail');
        const nodes = item.querySelectorAll<HTMLElement>('.exp-node');
        const meta = item.querySelector<HTMLElement>('.exp-meta');
        const body = item.querySelector<HTMLElement>('.exp-body');

        if (prefersReducedMotion) {
          gsap.set(rails, { scaleY: 1, transformOrigin: 'top center' });
          gsap.set(nodes, { scale: 1, opacity: 1, clearProps: 'transform' });
          if (meta)
            gsap.set(meta, { opacity: 1, x: 0, y: 0, clearProps: 'transform' });
          if (body)
            gsap.set(body, { opacity: 1, x: 0, y: 0, clearProps: 'transform' });
          return;
        }

        // Scroll-scrubbed vertical timeline rail fills smoothly with page scroll
        if (rails.length) {
          gsap.fromTo(
            rails,
            { scaleY: 0, transformOrigin: 'top center' },
            {
              scaleY: 1,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: item,
                start: 'top 78%',
                end: 'bottom 78%',
                scrub: isJunglee ? 0.55 : 0.3,
              },
            },
          );
        }

        // Skip re-hiding items already revealed (e.g. when toggling themes)
        if (revealedRef.current.has(idx)) {
          gsap.set(nodes, { scale: 1, opacity: 1, clearProps: 'transform' });
          if (meta)
            gsap.set(meta, { opacity: 1, x: 0, y: 0, clearProps: 'transform' });
          if (body)
            gsap.set(body, { opacity: 1, x: 0, y: 0, clearProps: 'transform' });
          return;
        }

        const ease = isJunglee ? 'power2.out' : 'power3.out';
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: 'top 86%',
            once: true,
            onEnter: () => {
              revealedRef.current.add(idx);
            },
          },
        });

        if (nodes.length) {
          tl.fromTo(
            nodes,
            { scale: 0, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: isJunglee ? 0.65 : 0.48,
              ease: isJunglee ? 'power2.out' : 'back.out(1.7)',
              force3D: true,
              clearProps: 'transform',
            },
            0,
          );
        }

        if (meta) {
          tl.fromTo(
            meta,
            isDesktop
              ? { opacity: 0, x: isJunglee ? -10 : -18 }
              : { opacity: 0, y: isJunglee ? 10 : 14 },
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration: isJunglee ? 0.85 : 0.62,
              ease,
              force3D: true,
              clearProps: 'transform',
            },
            0.05,
          );
        }

        if (body) {
          tl.fromTo(
            body,
            isDesktop
              ? { opacity: 0, x: isJunglee ? 10 : 18 }
              : { opacity: 0, y: isJunglee ? 12 : 16 },
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration: isJunglee ? 0.9 : 0.68,
              ease,
              force3D: true,
              clearProps: 'transform',
            },
            0.12,
          );
        }
      });
    },
    listRef,
    [isJunglee, isComic, isHalloween, isSpace, prefersReducedMotion],
  );

  const railFillColor = isSpace
    ? 'bg-[#F4F4F5]'
    : isComic
      ? 'bg-[#D9B45B]'
      : isHalloween
        ? 'bg-[#FF7518]'
        : isJunglee
          ? 'bg-[#4B5842]'
          : 'bg-black';

  return (
    <SectionBlock id="experience" title="Experience">
      <div ref={listRef} className="space-y-12">
        {experiences.map((exp, i) => {
          const isLatest = i === 0;

          return (
            <article
              key={exp.role}
              className={`exp-item group relative pl-8 md:pl-0 border-l md:border-l-0 md:grid md:grid-cols-[1fr_2fr] md:gap-8 pb-12 last:pb-0 ${
                isSpace
                  ? 'border-white/15'
                  : isComic
                    ? 'border-[#888888]/50'
                    : isHalloween
                      ? 'border-[#FF7518]/25'
                      : isJunglee
                        ? 'border-[#4B5842]/25'
                        : 'border-black/15'
              }`}
            >
              {/* Mobile scroll-scrubbed progress rail */}
              <span
                aria-hidden="true"
                className={`exp-rail md:hidden pointer-events-none absolute -left-[1.5px] top-0 bottom-0 w-[2px] origin-top will-change-transform ${railFillColor}`}
              />

              {/* Mobile Timeline Node (positioned directly on article border-l) */}
              <div
                className={`exp-node md:hidden absolute top-1.5 z-10 ${
                  isComic
                    ? '-left-[7px] w-[13px] h-[13px]'
                    : isHalloween || isJunglee
                      ? '-left-[6px] w-[11px] h-[11px]'
                      : '-left-[5px] w-[9px] h-[9px]'
                }`}
              >
                <div
                  className={`w-full h-full rounded-none transition-[transform,background-color,box-shadow] motion-reduce:transition-none motion-reduce:transform-none ${
                    isSpace
                      ? `border border-white duration-300 rounded-full ${
                          isLatest ? 'bg-[#F4F4F5]' : 'bg-[#08080A] group-hover:bg-[#F4F4F5]'
                        }`
                      : isComic
                        ? `border-2 border-[#171717] rotate-45 duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125 ${
                            isLatest
                              ? 'bg-[#D9B45B]'
                              : 'bg-[#FFFFFF] group-hover:bg-[#D9B45B]'
                          }`
                        : isHalloween
                          ? `border border-black duration-300 ${
                              isLatest
                                ? 'bg-[#FF7518]'
                                : 'bg-black group-hover:bg-[#FF7518]'
                            }`
                          : isJunglee
                            ? `border border-black duration-500 ${
                                isLatest
                                  ? 'bg-[#4B5842] shadow-[0_0_8px_rgba(75,88,66,0.55)]'
                                  : 'bg-black group-hover:bg-[#4B5842]'
                              }`
                            : 'bg-black duration-300 group-hover:scale-125'
                  }`}
                />
              </div>

              <div
                className={`md:text-right md:pr-8 md:border-r relative ${
                  isSpace
                    ? 'md:border-white/15'
                    : isComic
                      ? 'md:border-[#888888]/50'
                      : isHalloween
                        ? 'md:border-[#FF7518]/25'
                        : isJunglee
                          ? 'md:border-[#4B5842]/25'
                          : 'md:border-black/15'
                }`}
              >
                {/* Desktop scroll-scrubbed progress rail */}
                <span
                  aria-hidden="true"
                  className={`exp-rail hidden md:block pointer-events-none absolute -right-[1.5px] top-0 bottom-0 w-[2px] origin-top will-change-transform ${railFillColor}`}
                />

                {/* Desktop Timeline Node (outer pop wrapper + inner hover scale) */}
                <div
                  className={`exp-node hidden md:block absolute top-1.5 z-10 ${
                    isComic
                      ? '-right-[7px] w-[13px] h-[13px]'
                      : isHalloween || isJunglee
                        ? '-right-[6px] w-[11px] h-[11px]'
                        : '-right-[5px] w-[9px] h-[9px]'
                  }`}
                >
                  <div
                    className={`w-full h-full rounded-none transition-[transform,background-color,box-shadow] motion-reduce:transition-none motion-reduce:transform-none ${
                      isSpace
                        ? `rounded-full border border-white duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125 ${
                            isLatest
                              ? 'bg-[#F4F4F5]'
                              : 'bg-[#08080A] group-hover:bg-[#F4F4F5]'
                          }`
                        : isComic
                          ? `border-2 border-[#171717] rotate-45 duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125 ${
                              isLatest
                                ? 'bg-[#D9B45B] group-hover:shadow-[0_0_0_4px_rgba(217,180,91,0.28)]'
                                : 'bg-[#FFFFFF] group-hover:bg-[#D9B45B]'
                            }`
                          : isHalloween
                            ? `border border-black duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125 ${
                                isLatest
                                  ? 'bg-[#FF7518] group-hover:shadow-[0_0_10px_rgba(255,117,24,0.65)]'
                                  : 'bg-black group-hover:bg-[#FF7518]'
                              }`
                            : isJunglee
                              ? `border border-black duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-125 ${
                                  isLatest
                                    ? 'bg-[#4B5842] shadow-[0_0_8px_rgba(75,88,66,0.55)] group-hover:shadow-[0_0_0_4px_rgba(138,154,134,0.35)]'
                                    : 'bg-black group-hover:bg-[#4B5842]'
                                }`
                              : 'bg-black duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.35] group-hover:shadow-[0_0_0_4px_rgba(0,0,0,0.12)]'
                    }`}
                  />
                </div>

                {/* Metadata */}
                <div className="exp-meta">
                  <div className="flex items-center gap-2 md:justify-end mb-1.5 flex-wrap">
                    {isComic && (
                      <span
                        className={`${
                          isLatest ? 'comic-badge-gold' : 'comic-badge-concrete'
                        } text-[9px] px-2 py-0.5 transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transform-none`}
                      >
                        {exp.chapter}
                      </span>
                    )}
                    {isJunglee && (
                      <span className="font-mono text-[9px] px-2 py-0.5 font-bold uppercase tracking-wider border border-black bg-white text-black shadow-[2px_2px_0px_#4B5842] transition-shadow duration-500 group-hover:shadow-[3px_3px_0px_#8A9A86]">
                        🎋 {isLatest ? 'CURRENT FOCUS' : 'JOURNEY'}
                      </span>
                    )}
                    <time
                      className={`block font-mono text-xs tracking-widest uppercase transition-colors duration-300 ${
                        isSpace
                          ? 'text-[#A1A1AA] group-hover:text-white'
                          : isComic
                            ? 'text-[#D9D9D9] group-hover:text-[#D9B45B]'
                            : isHalloween
                              ? 'text-[#FF7518] font-bold'
                              : isJunglee
                                ? 'text-[#4B5842] font-bold'
                                : 'text-foreground/60 group-hover:text-foreground'
                      }`}
                    >
                      {exp.period}
                    </time>
                  </div>
                  <h3
                    className={`font-bold text-base md:text-lg transition-colors duration-300 ${
                      isComic
                        ? 'text-[#FFFFFF] group-hover:text-[#D9B45B]'
                        : isHalloween
                          ? 'text-foreground group-hover:text-[#FF7518]'
                          : isJunglee
                            ? 'text-foreground group-hover:text-[#2D3A29]'
                            : 'text-foreground'
                    }`}
                  >
                    {exp.company}
                  </h3>
                </div>
              </div>

              {/* Right Content Panel (outer GSAP wrapper + inner pure-CSS hover card) */}
              <div className="exp-body mt-2 md:mt-0">
                <div
                  className={`motion-reduce:transition-none motion-reduce:transform-none ${
                    isSpace
                      ? 'space-shape-orbital bg-[#111114] border border-white/15 p-5 md:p-6 transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 md:hover:translate-x-1 hover:border-white'
                      : isComic
                        ? 'comic-panel-white p-5 md:p-6'
                        : isJunglee
                          ? 'bg-white border-2 border-black p-5 md:p-6 shadow-[4px_4px_0px_#4B5842] transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:-translate-y-0.5 md:hover:translate-x-1 hover:border-[#4B5842] hover:shadow-[6px_6px_0px_#8A9A86] active:translate-y-0'
                          : isHalloween
                            ? '-mx-3 px-3 py-3 -my-3 md:-mx-4 md:px-4 md:py-4 md:-my-4 border border-transparent transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:translate-x-1.5 group-hover:bg-[#FF7518]/[0.045] group-hover:border-[#FF7518]/30'
                            : '-mx-3 px-3 py-3 -my-3 md:-mx-4 md:px-4 md:py-4 md:-my-4 border border-transparent transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:translate-x-1.5 group-hover:bg-black/[0.025] group-hover:border-black/15'
                  }`}
                >
                  <h4
                    className={`text-base font-bold md:hidden mb-2 ${
                      isComic ? 'text-[#171717]' : 'text-foreground'
                    }`}
                  >
                    {exp.role}
                  </h4>
                  <h4
                    className={`text-lg font-bold hidden md:block mb-3 ${
                      isComic ? 'text-[#171717]' : 'text-foreground'
                    }`}
                  >
                    {exp.role}
                  </h4>
                  <p
                    className={`text-sm leading-relaxed transition-colors duration-300 ${
                      isComic
                        ? 'text-[#171717]/85 font-normal'
                        : 'body-text group-hover:text-foreground'
                    }`}
                  >
                    {exp.description}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </SectionBlock>
  );
};

export default ExperienceSection;
