import { useState, useRef } from 'react';
import { Github } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionBlock from './SectionBlock';
import ProjectCard from './ProjectCard';
import { playHover, playClick } from '@/hooks/useSoundEffects';
import { PROJECTS, type FilterKey } from '@/data/projects';
import {
  useComic,
  useHalloween,
  useJunglee,
  useSpace,
} from '@/context/ThemeContext';

// ─── Filter definitions ───────────────────────────────────────────────────────
const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'ai', label: 'AI' },
  { key: 'web', label: 'Web' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'ecommerce', label: 'E-Commerce' },
];

// ─── Card enter/exit variants ─────────────────────────────────────────────────
const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.38,
      delay: i * 0.05,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
  exit: {
    opacity: 0,
    y: -12,
    scale: 0.97,
    transition: { duration: 0.2, ease: 'easeIn' as const },
  },
};

// ─── Component ────────────────────────────────────────────────────────────────
const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const { isComic } = useComic();
  const { isHalloween } = useHalloween();
  const { isJunglee } = useJunglee();
  const { isSpace } = useSpace();
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter));

  return (
    <SectionBlock id="projects" title="Projects">
      {/* ── Filter Tabs ── */}
      <div className="flex flex-wrap gap-2.5 mb-10">
        {FILTERS.map((f) => {
          const count =
            f.key === 'all'
              ? PROJECTS.length
              : PROJECTS.filter((p) =>
                  p.categories.includes(f.key as Exclude<FilterKey, 'all'>),
                ).length;

          const isActive = activeFilter === f.key;

          return (
            <button
              key={f.key}
              id={`filter-${f.key}`}
              onClick={() => {
                playClick();
                setActiveFilter(f.key);
              }}
              onMouseEnter={playHover}
              aria-pressed={isActive}
              aria-label={`Filter by ${f.label} (${count} projects)`}
              className={[
                'relative flex items-center gap-2 px-4 py-2 font-mono text-xs font-black uppercase tracking-widest transition-all duration-200 rounded-none select-none',
                isActive
                  ? isSpace
                    ? 'border bg-[#F4F4F5] text-[#08080A] border-[#F4F4F5]'
                    : isComic
                      ? 'border-2 bg-[#D9B45B] text-[#171717] border-[#FFFFFF] shadow-[4px_4px_0px_#B58B32]'
                      : isHalloween
                        ? 'border-2 bg-black text-[#FF7518] border-[#FF7518] shadow-[4px_4px_0px_0px_#FF7518]'
                        : isJunglee
                          ? 'border-2 bg-black text-[#8A9A86] border-[#4B5842] shadow-[4px_4px_0px_0px_#4B5842]'
                          : 'border-2 bg-black text-white border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]'
                  : isSpace
                    ? 'border bg-[#111114] text-[#A1A1AA] border-white/15 hover:border-white hover:text-[#F4F4F5]'
                    : isComic
                      ? 'border-2 bg-[#171717] text-[#D9D9D9] border-[#888888] shadow-[3px_3px_0px_#888888] hover:border-[#D9B45B] hover:text-[#FFFFFF] hover:shadow-[4px_4px_0px_#B58B32] hover:-translate-x-[1px] hover:-translate-y-[1px]'
                      : isHalloween
                        ? 'border-2 bg-white text-foreground border-black/40 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.08)] hover:border-[#FF7518] hover:text-[#FF7518] hover:shadow-[4px_4px_0px_0px_#FF7518] hover:-translate-x-[1px] hover:-translate-y-[1px]'
                        : isJunglee
                          ? 'border-2 bg-white text-foreground border-black/40 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.08)] hover:border-[#4B5842] hover:text-[#4B5842] hover:shadow-[4px_4px_0px_0px_#4B5842] hover:-translate-x-[1px] hover:-translate-y-[1px]'
                          : 'border-2 bg-white text-foreground border-black/40 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.08)] hover:border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-[1px] hover:-translate-y-[1px]',
              ].join(' ')}
            >
              <span>{f.label}</span>
              {/* Live count pill */}
              <span
                className={[
                  'inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[9px] font-black rounded-none border transition-colors duration-200',
                  isActive
                    ? isSpace
                      ? 'bg-[#08080A] text-[#F4F4F5] border-[#08080A]'
                      : isComic
                        ? 'bg-[#171717] text-[#FFFFFF] border-[#171717]'
                        : isHalloween
                          ? 'bg-[#FF7518] text-black border-[#FF7518]'
                          : isJunglee
                            ? 'bg-[#4B5842] text-white border-[#4B5842]'
                            : 'bg-white text-black border-white/40'
                    : isSpace
                      ? 'bg-white/[0.08] text-[#D4D4D8] border-white/15'
                      : isComic
                        ? 'bg-[#D9D9D9] text-[#171717] border-[#D9D9D9]'
                        : isJunglee
                          ? 'bg-black/5 text-black border-black/10'
                          : 'bg-black/8 text-black border-black/10',
                ].join(' ')}
              >
                {count}
              </span>

              {/* Active indicator — animated underline */}
              {isActive && (
                <motion.span
                  layoutId="filter-underline"
                  className={`absolute bottom-0 left-0 right-0 h-[3px] ${
                    isSpace
                      ? 'bg-[#08080A]/40'
                      : isComic
                        ? 'bg-[#171717]'
                        : isHalloween
                          ? 'bg-[#FF7518]'
                          : isJunglee
                            ? 'bg-[#4B5842]'
                            : 'bg-white/40'
                  }`}
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
            </button>
          );
        })}

        {/* Total label */}
        <span
          className={`ml-auto self-center font-mono text-[10px] uppercase tracking-widest hidden sm:block ${
            isSpace
              ? 'text-[#A1A1AA]'
              : isComic
                ? 'text-[#888888]'
                : 'text-foreground/40'
          }`}
        >
          {filtered.length} / {PROJECTS.length} shown
        </span>
      </div>

      {/* ── Project Grid ── */}
      <div
        ref={gridRef}
        className="flex overflow-x-auto snap-x snap-mandatory gap-4 md:gap-6 pb-12 pt-6 px-4 -mx-4 scroll-pl-4 md:scroll-pl-0 no-scrollbar md:mx-0 md:px-0 md:pt-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-x-visible md:snap-none"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => {
            const categories = project.categories.map((cat) => {
              const match = FILTERS.find((f) => f.key === cat);
              return match
                ? { key: cat, label: match.label }
                : { key: cat, label: cat };
            });
            return (
              <motion.div
                key={project.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                exit="exit"
                layout
                className="gsap-project-card w-[80vw] max-w-[320px] shrink-0 snap-start md:snap-none md:w-auto md:max-w-none h-full"
              >
                <ProjectCard
                  project={{
                    ...project,
                    categories,
                  }}
                  index={i}
                />
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Empty state — when no projects match */}
        {filtered.length === 0 && (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="col-span-full py-20 text-center"
          >
            <p
              className={`font-mono text-sm uppercase tracking-widest ${
                isSpace
                  ? 'text-[#A1A1AA]'
                  : isComic
                    ? 'text-[#888888]'
                    : 'text-foreground/40'
              }`}
            >
              No projects in this category yet.
            </p>
          </motion.div>
        )}
      </div>

      {/* ── GitHub Link ── */}
      <div className="mt-8">
        <a
          href="https://github.com/VARA4u-tech"
          target="_blank"
          rel="noopener noreferrer"
          onClick={playClick}
          className={`group flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] pb-1 hover:gap-5 transition-all w-fit ${
            isSpace
              ? 'border-b border-white/40 text-[#F4F4F5] hover:border-white hover:text-white'
              : isComic
                ? 'border-b-2 text-[#FFFFFF] border-[#D9B45B] hover:text-[#D9B45B]'
                : isHalloween
                  ? 'border-b-2 border-[#FF7518] hover:text-[#FF7518]'
                  : isJunglee
                    ? 'border-b-2 border-[#4B5842] text-[#4B5842] hover:text-[#2D3A29]'
                    : 'border-b-2 border-black'
          }`}
        >
          <Github className="w-4 h-4" />
          Explore Original Repositories
        </a>
      </div>
    </SectionBlock>
  );
};

export default ProjectsSection;
