import { useRef } from 'react';
import SectionBlock from './SectionBlock';
import { useTheme } from '@/context/ThemeContext';
import { gsap } from '@/lib/gsap';
import { useGSAPContext } from '@/hooks/useGSAPContext';

interface EducationItem {
  degree: string;
  school: string;
  year: string;
  description?: string[];
}

const education: EducationItem[] = [
  {
    degree:
      'Master of Computer Applications (MCA), DVR & Dr. HS MIC College of Technology (Autonomous),Kanchikacherla',
    school:
      'Affiliated to Jawaharlal Nehru Technological University Kakinada (JNTUK)',
    year: '2024 – 2026(Pursuing)',
    description: [
      'Completed industry-focused training in Full Stack Web Development, covering React.js, Node.js, Express.js , MongoDB, and RESTful APIs.',
      'Acquired practical knowledge of Java Programming, Object-Oriented Programming (OOP), and Data Structures.',
      'Strengthened skills in Database Management Systems (DBMS), SQL query optimization, and database design.',
      'Gained hands-on experience in Web Technologies including HTML5, CSS3, JavaScript, and responsive design principles.',
    ],
  },
  {
    degree:
      'Bachelor of Science (B.Sc. – Mathematics, Statistics & Computer Science),Gowtham Degree College,Vijayawada',
    school: 'Affiliated to Krishna University',
    year: '2021 – 2024',
    description: [
      'Built a strong foundation in Computer Science, programming, database management, and problem-solving.',
      'Developed analytical and quantitative skills through Mathematics and Statistics.',
      'Gained knowledge of software development concepts, data analysis, and computational thinking.',
    ],
  },
];

const EducationSection = () => {
  const { isComic, isHalloween, isJunglee, isSpace, prefersReducedMotion } =
    useTheme();
  const listRef = useRef<HTMLDivElement>(null);
  const revealedRef = useRef<Set<number>>(new Set());

  useGSAPContext(
    () => {
      const container = listRef.current;
      if (!container) return;

      const items = container.querySelectorAll<HTMLElement>('.edu-item');

      items.forEach((item, idx) => {
        const rail = item.querySelector<HTMLElement>('.edu-rail');
        const head = item.querySelector<HTMLElement>('.edu-head');
        const bullets = item.querySelectorAll<HTMLElement>('.edu-bullet');

        if (prefersReducedMotion || revealedRef.current.has(idx)) {
          if (rail) gsap.set(rail, { scaleY: 1, clearProps: 'transform' });
          if (head)
            gsap.set(head, { opacity: 1, y: 0, clearProps: 'transform' });
          if (bullets.length) {
            gsap.set(bullets, { opacity: 1, y: 0, clearProps: 'transform' });
          }
          return;
        }

        const ease = isJunglee || isSpace ? 'power2.out' : 'power3.out';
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

        if (rail) {
          tl.fromTo(
            rail,
            { scaleY: 0, transformOrigin: 'top center' },
            {
              scaleY: 1,
              duration: isJunglee || isSpace ? 0.95 : 0.72,
              ease,
              force3D: true,
            },
            0,
          );
        }

        if (head) {
          tl.fromTo(
            head,
            { opacity: 0, y: isJunglee ? 14 : 22 },
            {
              opacity: 1,
              y: 0,
              duration: isJunglee ? 0.85 : 0.65,
              ease,
              force3D: true,
              clearProps: 'transform',
            },
            0.06,
          );
        }

        if (bullets.length) {
          tl.fromTo(
            bullets,
            { opacity: 0, y: isJunglee ? 9 : 12 },
            {
              opacity: 1,
              y: 0,
              duration: isJunglee ? 0.7 : 0.52,
              stagger: isJunglee ? 0.065 : 0.05,
              ease,
              force3D: true,
              clearProps: 'transform',
            },
            0.16,
          );
        }
      });
    },
    listRef,
    [isJunglee, isComic, isHalloween, isSpace, prefersReducedMotion],
  );

  return (
    <SectionBlock id="education" title="Education">
      <div ref={listRef} className="space-y-8">
        {education.map((item) => {
          const isMca = item.degree.includes('Master');
          const badgeText = isMca
            ? 'POSTGRADUATE // MCA'
            : 'UNDERGRADUATE // B.SC';

          return (
            <article key={item.degree} className="edu-item">
              <div
                className={`group relative motion-reduce:transition-none motion-reduce:transform-none ${
                  isSpace
                    ? 'space-shape-edu-tab pl-6 pr-5 py-5 border-l border-white/25 transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] md:hover:translate-x-1 hover:bg-white/[0.04] hover:border-white/55 active:bg-white/[0.06]'
                    : isComic
                      ? `${isMca ? 'comic-panel-white' : 'comic-panel-concrete'} p-6`
                      : isHalloween
                        ? 'pl-6 pr-4 py-4 border-l-2 border-[#FF7518]/25 transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:translate-x-1.5 hover:bg-[#FF7518]/[0.045] hover:border-[#FF7518]/60 active:bg-[#FF7518]/[0.06]'
                        : isJunglee
                          ? 'pl-6 pr-4 py-4 border-l-2 border-[#4B5842]/25 transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] md:hover:translate-x-1 hover:bg-[#4B5842]/[0.045] hover:border-[#4B5842]/55 active:bg-[#4B5842]/[0.06]'
                          : 'pl-6 pr-4 py-4 border-l-2 border-black/10 transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:translate-x-1.5 hover:bg-black/[0.025] hover:border-black/40 active:bg-black/[0.04]'
                }`}
              >
                {/* Animated scroll-drawn left accent rail */}
                <span
                  aria-hidden="true"
                  className={`edu-rail pointer-events-none absolute top-0 bottom-0 origin-top will-change-transform transition-[transform,opacity] motion-reduce:transition-none ${
                    isSpace
                      ? '-left-[1px] w-[1px] bg-[#F4F4F5] duration-500 opacity-65 group-hover:opacity-100 group-hover:scale-x-[2]'
                      : isComic
                        ? `left-0 w-1 ${isMca ? 'bg-[#D9B45B]' : 'bg-[#171717]'}`
                        : isHalloween
                          ? '-left-[2px] w-[2px] bg-[#FF7518] duration-300 opacity-75 group-hover:opacity-100 group-hover:scale-x-[1.75]'
                          : isJunglee
                            ? '-left-[2px] w-[2px] bg-[#4B5842] duration-500 opacity-70 group-hover:opacity-100 group-hover:scale-x-[1.6]'
                            : '-left-[2px] w-[2px] bg-black duration-300 opacity-50 group-hover:opacity-100 group-hover:scale-x-[1.75]'
                  }`}
                />

                <div className="edu-head">
                  {isComic && (
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`${isMca ? 'comic-badge-gold' : 'comic-badge-dark'} text-[9px] px-2 py-0.5`}
                      >
                        {badgeText}
                      </span>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#171717]/60">
                        ACADEMIC RECORD
                      </span>
                    </div>
                  )}
                  {isJunglee && (
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[9px] px-2 py-0.5 font-bold uppercase tracking-wider border border-black bg-white text-black shadow-[2px_2px_0px_#4B5842] transition-shadow duration-500 group-hover:shadow-[3px_3px_0px_#8A9A86]">
                        🎋 {badgeText}
                      </span>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#4B5842]/80 transition-colors duration-500 group-hover:text-[#4B5842]">
                        ACADEMIC FOUNDATION
                      </span>
                    </div>
                  )}

                  <h3
                    className={`text-base md:text-lg font-bold transition-colors duration-300 ${
                      isSpace
                        ? 'text-[#F4F4F5] group-hover:text-white'
                        : isComic
                          ? 'text-[#171717]'
                          : isHalloween
                            ? 'text-foreground group-hover:text-[#FF7518]'
                            : isJunglee
                              ? 'text-foreground group-hover:text-[#2D3A29]'
                              : 'text-foreground'
                    }`}
                  >
                    {item.degree}
                  </h3>
                  <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-4 mt-2">
                    <span
                      className={`text-sm font-medium ${
                        isSpace
                          ? 'text-[#D4D4D8]'
                          : isComic
                            ? 'text-[#171717]'
                            : 'text-foreground/90'
                      }`}
                    >
                      {item.school}
                    </span>
                    <span
                      className={`hidden md:inline ${
                        isSpace
                          ? 'text-white/25'
                          : isComic
                            ? 'text-[#888888]'
                            : isJunglee
                              ? 'text-[#4B5842]'
                              : 'text-foreground/20'
                      }`}
                    >
                      •
                    </span>
                    <span
                      className={`font-mono text-xs transition-colors duration-300 ${
                        isSpace
                          ? 'text-[#A1A1AA] group-hover:text-white'
                          : isComic
                            ? 'font-bold text-[#B58B32]'
                            : isHalloween
                              ? 'font-bold text-[#FF7518]'
                              : isJunglee
                                ? 'font-bold text-[#4B5842]'
                                : 'text-foreground/60 group-hover:text-foreground'
                      }`}
                    >
                      {item.year}
                    </span>
                  </div>
                </div>

                {item.description && (
                  <ul
                    className={`mt-4 space-y-2 list-disc list-outside pl-4 text-sm ${
                      isSpace
                        ? 'text-[#D4D4D8] marker:text-white/55'
                        : isComic
                          ? 'text-[#171717]/85'
                          : isHalloween
                            ? 'text-foreground/85 marker:text-[#FF7518]'
                            : isJunglee
                              ? 'text-foreground/85 marker:text-[#4B5842]'
                              : 'text-foreground/80'
                    }`}
                  >
                    {item.description.map((point, i) => (
                      <li
                        key={i}
                        className={`edu-bullet leading-relaxed transition-colors duration-300 ${
                          isSpace
                            ? 'group-hover:text-[#F4F4F5]'
                            : 'group-hover:text-foreground'
                        }`}
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </SectionBlock>
  );
};

export default EducationSection;
