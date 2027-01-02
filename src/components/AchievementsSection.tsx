import { useState } from 'react';
import SectionBlock from './SectionBlock';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ArrowUpRight, Award, Plus } from 'lucide-react';
import {
  useComic,
  useHalloween,
  useJunglee,
  useSpace,
} from '@/context/ThemeContext';
import { playClick, playHover } from '@/hooks/useSoundEffects';

type Category = 'All' | 'Hackathon' | 'Bootcamp' | 'Workshop' | 'Internship';

const achievements: {
  title: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
  category: Exclude<Category, 'All'>;
  tag: string;
}[] = [
  {
    title: 'Game On: Imagine the Impossible',
    issuer: 'Google Student Ambassador Program',
    date: 'NOV 2026',
    description:
      'Actively participated in the Product Trial organised under the Google Student Ambassador Program 2026, creating an original game concept using Gemini and bringing its world to life with Nano Banana.',
    image:
      'https://res.cloudinary.com/dqi1epget/image/upload/v1795759927/Screenshot_2026-11-27_114121_rjywwn.png',
    category: 'Workshop',
    tag: 'Google · Gemini AI',
  },
  {
    title: 'ChatGPT Codex India Hackathon 2026',
    issuer: 'BlockseBlock',
    date: 'AUG 2026',
    description:
      'Participated in the ChatGPT Codex India Hackathon 2026, building agentic applications utilizing OpenAI Codex for advanced AI workflows.',
    image:
      'https://res.cloudinary.com/dqi1epget/image/upload/v1787065010/Screenshot_2026-08-18_202615_fedqbc.png',
    category: 'Hackathon',
    tag: 'National Level',
  },
  {
    title: 'How Software Teams Actually Work',
    issuer: 'Frontlines EduTech (FLM)',
    date: 'MAY 2026',
    description:
      'Actively participated in the "How Software Teams Actually Work" session organized by Frontlines EduTech Private Limited, learning about agile workflows, team collaboration, and industry software development practices.',
    image:
      'https://res.cloudinary.com/dqi1epget/image/upload/v1779377800/WhatsApp_Image_2026-05-21_at_9.05.51_PM_etr9z3.jpg',
    category: 'Workshop',
    tag: 'Industry Skills',
  },
  {
    title: 'Innovate Andhra Hackathon 2025 (Data & AI)',
    issuer: 'Academy of Tech Masters',
    date: 'DEC 2025',
    description:
      'Participated in the Innovate Andhra Hackathon 2025 (Data & AI) held at Academy Of Tech Masters, showcasing strong innovation, problem-solving, and teamwork skills in building data-driven AI solutions.',
    image:
      'https://res.cloudinary.com/dqi1epget/image/upload/v1777568671/ChatGPT_Image_Apr_30_2026_10_34_14_PM_g4hcev.png',
    category: 'Hackathon',
    tag: 'National Level',
  },
  {
    title: 'Machine Learning & LLMs Webinar',
    issuer: 'GUVI | HCL',
    date: 'OCT 2025',
    description:
      'Participated in the "Step into Machine Learning – From Foundations to Deep Learning and LLMs" webinar organized by GUVI and HCL, gaining valuable insights into advanced AI and machine learning concepts.',
    image:
      'https://res.cloudinary.com/dqi1epget/image/upload/v1777567637/WhatsApp_Image_2026-04-30_at_10.08.49_PM_ambhw8.jpg',
    category: 'Workshop',
    tag: 'AI / ML',
  },
  {
    title: 'Winter School on Decentralised Trust & Blockchains',
    issuer: 'IIT Madras (CyStar)',
    date: 'SEP 2025',
    description:
      'Successfully completed the Online Phase of the Winter School on Decentralised Trust and Blockchains 2025 organized by the Centre for Cybersecurity, Trust and Reliability (CyStar), IIT Madras.',
    image:
      'https://res.cloudinary.com/dqi1epget/image/upload/v1777567622/CODE25CEP133331087_blqiix.jpg',
    category: 'Workshop',
    tag: 'IIT Madras',
  },
  {
    title: 'Rise In & Build On Aptos Bootcamp',
    issuer: 'Rise in Aptos',
    date: 'AUG 2025',
    description:
      'Successfully graduated from the Rise In & Build On Aptos Bootcamp, demonstrating proficiency in Aptos blockchain development and building decentralized applications.',
    image:
      'https://res.cloudinary.com/dqi1epget/image/upload/v1777568814/ChatGPT_Image_Apr_30_2026_10_36_44_PM_pzo6dn.png',
    category: 'Bootcamp',
    tag: 'Blockchain',
  },
  {
    title: 'CODE SPARK India 2025',
    issuer: 'KBN College (Autonomous)',
    date: 'AUG 2025',
    description:
      'Participated in "CODE SPARK INDIA 2025", a two-day National-Level Coding and Innovation Hackathon. Demonstrated dedication, problem-solving abilities, and technical excellence in software development.',
    image:
      'https://res.cloudinary.com/dqi1epget/image/upload/v1777568705/ChatGPT_Image_Apr_30_2026_10_34_37_PM_hlgdqz.png',
    category: 'Hackathon',
    tag: '2-Day Event',
  },
  {
    title: 'Generative AI & Prompt Engineering Certificate',
    issuer: 'Blackbuck Engineers',
    date: 'MAY – JUL 2025',
    description:
      'Completed a 120-hour Short-Term Internship program focusing on ChatGPT, Prompt Engineering, and Generative AI. Developed expertise in designing structured prompt templates, leveraging Large Language Models, and integrating Generative AI workflows into application development.',
    image:
      'https://res.cloudinary.com/dqi1epget/image/upload/v1779377183/blackbucks_chrnv6.png',
    category: 'Internship',
    tag: '120 Hours',
  },
];

const CATEGORIES: Category[] = [
  'All',
  'Hackathon',
  'Bootcamp',
  'Workshop',
  'Internship',
];

// Set to true to re-enable certificate images and their reserved layout spacing.
const SHOW_ACHIEVEMENT_IMAGES = false;

const AchievementsSection = () => {
  const { isComic } = useComic();
  const { isHalloween } = useHalloween();
  const { isJunglee } = useJunglee();
  const { isSpace } = useSpace();
  const [active, setActive] = useState<Category>('All');
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalIdx, setModalIdx] = useState<number | null>(null);

  const filtered =
    active === 'All'
      ? achievements
      : achievements.filter((a) => a.category === active);

  const safeActiveIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));
  const selectedItem =
    modalIdx !== null && filtered[modalIdx] ? filtered[modalIdx] : null;

  const handleStripKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((idx + 1) % filtered.length);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((idx - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      playClick();
      if (safeActiveIdx === idx) setModalIdx(idx);
      else setActiveIdx(idx);
    }
  };

  return (
    <SectionBlock id="achievements" title="Achievements">
      {/* ── Top bar ──────────────────────────────────────────────── */}
      <div
        className={`mb-8 pb-6 space-y-4 ${
          isSpace
            ? 'border-b border-white/15'
            : isComic
              ? 'border-b-2 border-[#888888]/50'
              : 'border-b-2 border-black/10'
        }`}
      >
        {/* Stats row */}
        <div className="flex items-center gap-3">
          <Award
            className={`w-4 h-4 shrink-0 ${
              isSpace
                ? 'text-[#F4F4F5]'
                : isComic
                  ? 'text-[#D9B45B]'
                  : isHalloween
                    ? 'text-[#FF7518]'
                    : isJunglee
                      ? 'text-[#4B5842]'
                      : ''
            }`}
          />
          <span
            className={`font-mono text-xs sm:text-sm font-bold tracking-widest uppercase ${
              isSpace
                ? 'text-[#F4F4F5]'
                : isComic
                  ? 'text-[#FFFFFF]'
                  : 'text-foreground'
            }`}
          >
            {achievements.length} Certificates
          </span>
          <span
            className={`font-mono text-xs ${
              isSpace
                ? 'text-[#A1A1AA]'
                : isComic
                  ? 'text-[#888888]'
                  : isJunglee
                    ? 'text-[#4B5842]/70'
                    : 'text-foreground/40'
            }`}
          >
            / {filtered.length} shown
          </span>
          <span
            className={`hidden lg:inline-block ml-auto font-mono text-[10px] uppercase tracking-[0.2em] ${
              isSpace
                ? 'text-[#A1A1AA]/80'
                : isComic
                  ? 'text-[#888888]'
                  : isJunglee
                    ? 'text-[#4B5842]/70'
                    : 'text-foreground/40'
            }`}
          >
            Hover strip to expand
          </span>
        </div>

        {/* Filter pills — horizontally scrollable on mobile */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                playClick();
                setActive(cat);
                setActiveIdx(0);
                setModalIdx(null);
              }}
              onMouseEnter={playHover}
              className={`font-mono text-[10px] sm:text-[11px] tracking-widest uppercase px-3 sm:px-4 py-1.5 transition-all duration-200 whitespace-nowrap shrink-0 rounded-none ${
                active === cat
                  ? isSpace
                    ? 'bg-[#F4F4F5] text-[#08080A] font-black border border-[#F4F4F5] shadow-[3px_3px_0_0_#08080A,4px_4px_0_0_rgba(255,255,255,0.5)]'
                    : isComic
                      ? 'border-2 bg-[#D9B45B] text-[#171717] font-black border-[#FFFFFF] shadow-[3px_3px_0px_#B58B32]'
                      : isHalloween
                        ? 'border-2 bg-black text-[#FF7518] font-black border-[#FF7518] shadow-[3px_3px_0px_0px_#FF7518]'
                        : isJunglee
                          ? 'border-2 bg-black text-[#8A9A86] font-black border-[#4B5842] shadow-[3px_3px_0px_0px_#4B5842]'
                          : 'border-2 bg-black text-white border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,0.25)]'
                  : isSpace
                    ? 'bg-[#111114] text-[#A1A1AA] border border-white/20 hover:border-white hover:text-[#F4F4F5]'
                    : isComic
                      ? 'border-2 bg-[#171717] text-[#D9D9D9] border-[#888888] hover:border-[#D9B45B] hover:text-[#FFFFFF] hover:shadow-[3px_3px_0px_#B58B32]'
                      : isHalloween
                        ? 'border-2 bg-transparent text-foreground border-black/30 hover:border-[#FF7518] hover:text-[#FF7518] hover:shadow-[3px_3px_0px_0px_#FF7518]'
                        : isJunglee
                          ? 'border-2 bg-transparent text-foreground border-black/30 hover:border-[#4B5842] hover:text-[#4B5842] hover:shadow-[3px_3px_0px_0px_#4B5842]'
                          : 'border-2 bg-transparent text-foreground border-black/25 hover:border-black hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          DESKTOP (≥ lg): Expand-on-Hover Accordion Gallery Strips
      ════════════════════════════════════════════════════════════ */}
      {filtered.length > 0 && (
        <div
          className="hidden lg:flex items-stretch gap-2.5 h-[440px] xl:h-[460px]"
          role="region"
          aria-label="Achievements expanding gallery"
        >
          {filtered.map((item, idx) => {
            const isExpanded = idx === safeActiveIdx;
            const expandedGrow =
              filtered.length === 1 ? 1 : filtered.length <= 3 ? 4 : 6;
            const indexLabel = String(idx + 1).padStart(2, '0');

            const panelTheme = isSpace
              ? isExpanded
                ? 'bg-[#111114] border border-white/85 text-[#F4F4F5] shadow-[5px_5px_0_0_#08080A,6px_6px_0_0_rgba(255,255,255,0.65)]'
                : 'bg-[#0C0C0F] border border-white/18 text-[#A1A1AA] hover:border-white/60 hover:text-[#F4F4F5]'
              : isComic
                ? isExpanded
                  ? 'bg-[#FFFFFF] border-2 border-[#171717] text-[#171717] shadow-[5px_5px_0_0_#D9B45B]'
                  : 'bg-[#171717] border-2 border-[#888888] text-[#D9D9D9] hover:border-[#D9B45B]'
                : isHalloween
                  ? isExpanded
                    ? 'bg-[#111111] border-2 border-[#FF7518] text-white shadow-[5px_5px_0_0_#FF7518]'
                    : 'bg-white border-2 border-black text-foreground hover:border-[#FF7518] hover:text-[#FF7518]'
                  : isJunglee
                    ? isExpanded
                      ? 'bg-[#FBFBF8] border-2 border-[#2D3A29] text-[#1A1A1A] shadow-[5px_5px_0_0_#8A9A86]'
                      : 'bg-[#F3F5F0] border-2 border-[#2D3A29]/30 text-[#4B5842] hover:border-[#2D3A29]'
                    : isExpanded
                      ? 'bg-black border-2 border-black text-white shadow-[5px_5px_0_0_rgba(0,0,0,0.25)]'
                      : 'bg-white border-2 border-black/35 text-foreground hover:border-black';

            return (
              <div
                key={item.title}
                role="button"
                tabIndex={0}
                aria-expanded={isExpanded}
                aria-label={`${item.title} — ${item.issuer}`}
                onMouseEnter={() => {
                  if (!isExpanded) {
                    playHover();
                    setActiveIdx(idx);
                  }
                }}
                onFocus={() => setActiveIdx(idx)}
                onClick={() => {
                  playClick();
                  if (isExpanded) setModalIdx(idx);
                  else setActiveIdx(idx);
                }}
                onKeyDown={(e) => handleStripKeyDown(e, idx)}
                style={{ flexGrow: isExpanded ? expandedGrow : 1 }}
                className={`relative min-w-[54px] basis-0 overflow-hidden cursor-pointer rounded-none select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 transition-[flex-grow,background-color,border-color,box-shadow] duration-[580ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${panelTheme} ${
                  isSpace
                    ? 'focus-visible:ring-white focus-visible:ring-offset-[#08080A]'
                    : isComic
                      ? 'focus-visible:ring-[#D9B45B]'
                      : isHalloween
                        ? 'focus-visible:ring-[#FF7518]'
                        : isJunglee
                          ? 'focus-visible:ring-[#4B5842]'
                          : 'focus-visible:ring-black'
                }`}
              >
                {/* ── Collapsed vertical strip label */}
                <div
                  aria-hidden={isExpanded}
                  className={`absolute inset-0 flex flex-col items-center justify-between py-6 px-2 transition-opacity duration-200 motion-reduce:transition-none ${
                    isExpanded
                      ? 'opacity-0 pointer-events-none'
                      : 'opacity-100 delay-150'
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-bold tabular-nums tracking-wider ${
                      isSpace
                        ? 'text-[#A1A1AA]'
                        : isComic
                          ? 'text-[#D9B45B]'
                          : isHalloween
                            ? 'text-foreground/55'
                            : isJunglee
                              ? 'text-[#4B5842]'
                              : 'text-foreground/45'
                    }`}
                  >
                    {indexLabel}
                  </span>

                  <span
                    className={`[writing-mode:vertical-rl] rotate-180 font-mono text-[11px] font-bold uppercase tracking-[0.18em] max-h-[260px] overflow-hidden text-ellipsis whitespace-nowrap ${
                      isSpace
                        ? 'text-[#D4D4D8]'
                        : isComic
                          ? 'text-[#FFFFFF]'
                          : isJunglee
                            ? 'text-[#2D3A29]'
                            : 'text-foreground/85'
                    }`}
                  >
                    {item.title}
                  </span>

                  <span
                    className={`w-1.5 h-1.5 ${
                      isSpace
                        ? 'border border-white/45'
                        : isComic
                          ? 'bg-[#D9B45B]'
                          : isHalloween
                            ? 'bg-[#FF7518]'
                            : isJunglee
                              ? 'bg-[#4B5842]'
                              : 'bg-black'
                    }`}
                  />
                </div>

                {/* ── Expanded editorial panel */}
                <div
                  aria-hidden={!isExpanded}
                  className={`absolute inset-0 p-7 xl:p-8 flex flex-col justify-between transition-[opacity,transform] duration-300 motion-reduce:transition-none ${
                    isExpanded
                      ? 'opacity-100 translate-y-0 delay-150'
                      : 'opacity-0 translate-y-2 pointer-events-none'
                  }`}
                >
                  {/* Subtle oversized archival index watermark */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-3 -bottom-8 font-black text-[9.5rem] leading-none select-none ${
                      isSpace
                        ? 'text-white/[0.04]'
                        : isComic
                          ? 'text-[#171717]/[0.05]'
                          : isHalloween
                            ? 'text-[#FF7518]/[0.08]'
                            : isJunglee
                              ? 'text-[#4B5842]/[0.07]'
                              : 'text-white/[0.06]'
                    }`}
                  >
                    {indexLabel}
                  </span>

                  {/* Top metadata row */}
                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-xs font-bold tabular-nums tracking-widest ${
                          isSpace
                            ? 'text-[#A1A1AA]'
                            : isComic
                              ? 'text-[#888888]'
                              : isHalloween
                                ? 'text-[#FF7518]'
                                : isJunglee
                                  ? 'text-[#4B5842]'
                                  : 'text-white/60'
                        }`}
                      >
                        {indexLabel}
                      </span>
                      <span
                        className={`font-mono text-[10px] font-black uppercase tracking-widest px-2.5 py-1 leading-none rounded-none ${
                          isSpace
                            ? 'bg-[#F4F4F5] text-[#08080A]'
                            : isComic
                              ? 'bg-[#D9B45B] text-[#171717] border border-[#171717]'
                              : isHalloween
                                ? 'bg-[#FF7518] text-black'
                                : isJunglee
                                  ? 'bg-[#2D3A29] text-[#FBFBF8]'
                                  : 'bg-white text-black'
                        }`}
                      >
                        {item.category}
                      </span>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.2em] ${
                          isSpace
                            ? 'text-[#A1A1AA]'
                            : isComic
                              ? 'text-[#B58B32] font-bold'
                              : isHalloween
                                ? 'text-white/60'
                                : isJunglee
                                  ? 'text-[#4B5842]'
                                  : 'text-white/55'
                        }`}
                      >
                        {item.date}
                      </span>
                    </div>

                    <ArrowUpRight
                      className={`w-5 h-5 shrink-0 ${
                        isSpace
                          ? 'text-[#F4F4F5]'
                          : isComic
                            ? 'text-[#171717]'
                            : isHalloween
                              ? 'text-[#FF7518]'
                              : isJunglee
                                ? 'text-[#2D3A29]'
                                : 'text-white'
                      }`}
                    />
                  </div>

                  {/* Center details + optional image slot (kept hidden while SHOW_ACHIEVEMENT_IMAGES = false) */}
                  <div className="relative z-10 flex items-center gap-6 my-auto">
                    <div
                      className={`w-48 h-32 shrink-0 overflow-hidden border ${
                        SHOW_ACHIEVEMENT_IMAGES ? 'block' : 'hidden'
                      } ${isSpace ? 'border-white/20 bg-[#08080A]' : 'border-black/20'}`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover object-top"
                        loading="lazy"
                      />
                    </div>

                    <div className="min-w-0 max-w-xl">
                      <h3 className="font-black text-2xl xl:text-3xl leading-[1.12] tracking-tight mb-2">
                        {item.title}
                      </h3>
                      <p
                        className={`font-mono text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 ${
                          isSpace
                            ? 'text-[#A1A1AA]'
                            : isComic
                              ? 'text-[#B58B32]'
                              : isHalloween
                                ? 'text-[#FF7518]'
                                : isJunglee
                                  ? 'text-[#4B5842]'
                                  : 'text-white/70'
                        }`}
                      >
                        {item.issuer}
                      </p>
                      <p
                        className={`text-sm leading-relaxed line-clamp-4 ${
                          isSpace
                            ? 'text-[#D4D4D8]'
                            : isComic
                              ? 'text-[#171717]/80'
                              : isHalloween
                                ? 'text-white/78'
                                : isJunglee
                                  ? 'text-[#1A1A1A]/75'
                                  : 'text-white/80'
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom bar: tag + View Details CTA */}
                  <div
                    className={`relative z-10 pt-4 border-t flex items-center justify-between gap-4 ${
                      isSpace
                        ? 'border-white/15'
                        : isComic
                          ? 'border-[#171717]/15'
                          : isHalloween
                            ? 'border-white/15'
                            : isJunglee
                              ? 'border-[#2D3A29]/20'
                              : 'border-white/20'
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 border rounded-none ${
                        isSpace
                          ? 'border-white/25 text-[#D4D4D8]'
                          : isComic
                            ? 'border-[#171717] bg-[#D9D9D9] text-[#171717] font-bold'
                            : isHalloween
                              ? 'border-[#FF7518]/60 text-[#FF7518]'
                              : isJunglee
                                ? 'border-[#2D3A29]/35 text-[#2D3A29]'
                                : 'border-white/30 text-white/85'
                      }`}
                    >
                      {item.tag}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        playClick();
                        setModalIdx(idx);
                      }}
                      className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-[0.2em] px-3.5 py-2 border rounded-none transition-colors duration-200 ${
                        isSpace
                          ? 'border-[#F4F4F5] bg-[#F4F4F5] text-[#08080A] hover:bg-[#08080A] hover:text-[#F4F4F5]'
                          : isComic
                            ? 'border-[#171717] bg-[#171717] text-[#D9B45B] hover:bg-[#D9B45B] hover:text-[#171717]'
                            : isHalloween
                              ? 'border-[#FF7518] bg-[#FF7518] text-black hover:bg-black hover:text-[#FF7518]'
                              : isJunglee
                                ? 'border-[#2D3A29] bg-[#2D3A29] text-[#FBFBF8] hover:bg-[#4B5842]'
                                : 'border-white bg-white text-black hover:bg-black hover:text-white'
                      }`}
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════
          MOBILE / TABLET (< lg): Vertical Expand-on-Tap Accordion
      ════════════════════════════════════════════════════════════ */}
      {filtered.length > 0 && (
        <div className="flex flex-col gap-2.5 lg:hidden">
          {filtered.map((item, idx) => {
            const isExpanded = idx === safeActiveIdx;
            const indexLabel = String(idx + 1).padStart(2, '0');

            return (
              <div
                key={item.title}
                className={`rounded-none transition-[border-color,background-color,box-shadow] duration-300 ${
                  isSpace
                    ? isExpanded
                      ? 'bg-[#111114] border border-white/80 text-[#F4F4F5] shadow-[4px_4px_0_0_#08080A,5px_5px_0_0_rgba(255,255,255,0.55)]'
                      : 'bg-[#0C0C0F] border border-white/18 text-[#F4F4F5]'
                    : isComic
                      ? isExpanded
                        ? 'bg-[#FFFFFF] border-2 border-[#171717] text-[#171717] shadow-[4px_4px_0_0_#D9B45B]'
                        : 'bg-[#171717] border-2 border-[#888888] text-[#FFFFFF]'
                      : isHalloween
                        ? isExpanded
                          ? 'bg-[#111111] border-2 border-[#FF7518] text-white shadow-[4px_4px_0_0_#FF7518]'
                          : 'bg-white border-2 border-black text-foreground'
                        : isJunglee
                          ? isExpanded
                            ? 'bg-[#FBFBF8] border-2 border-[#2D3A29] text-[#1A1A1A] shadow-[4px_4px_0_0_#8A9A86]'
                            : 'bg-[#F3F5F0] border-2 border-[#2D3A29]/30 text-[#1A1A1A]'
                          : isExpanded
                            ? 'bg-black border-2 border-black text-white shadow-[4px_4px_0_0_rgba(0,0,0,0.22)]'
                            : 'bg-white border-2 border-black/35 text-foreground'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => {
                    playClick();
                    setActiveIdx(idx);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-4 text-left touch-manipulation"
                >
                  <span
                    className={`font-mono text-xs font-bold tabular-nums w-6 shrink-0 ${
                      isSpace
                        ? 'text-[#A1A1AA]'
                        : isComic
                          ? isExpanded
                            ? 'text-[#B58B32]'
                            : 'text-[#D9B45B]'
                          : isHalloween
                            ? 'text-[#FF7518]'
                            : isJunglee
                              ? 'text-[#4B5842]'
                              : isExpanded
                                ? 'text-white/60'
                                : 'text-foreground/45'
                    }`}
                  >
                    {indexLabel}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span
                        className={`text-[9px] font-mono font-black uppercase px-1.5 py-0.5 leading-none ${
                          isSpace
                            ? 'bg-[#F4F4F5] text-[#08080A]'
                            : isComic
                              ? 'bg-[#D9B45B] text-[#171717]'
                              : isHalloween
                                ? 'bg-[#FF7518] text-black'
                                : isJunglee
                                  ? 'bg-[#2D3A29] text-[#FBFBF8]'
                                  : isExpanded
                                    ? 'bg-white text-black'
                                    : 'bg-black text-white'
                        }`}
                      >
                        {item.category}
                      </span>
                      <span
                        className={`font-mono text-[9px] uppercase tracking-widest ${
                          isSpace
                            ? 'text-[#A1A1AA]'
                            : isComic
                              ? 'text-[#888888]'
                              : isJunglee
                                ? 'text-[#4B5842]'
                                : isExpanded
                                  ? 'text-white/60'
                                  : 'text-foreground/45'
                        }`}
                      >
                        {item.date}
                      </span>
                    </div>
                    <h3 className="font-black text-sm leading-snug tracking-tight line-clamp-2">
                      {item.title}
                    </h3>
                  </div>

                  <Plus
                    className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                      isExpanded ? 'rotate-45' : 'rotate-0'
                    }`}
                  />
                </button>

                {/* Smooth CSS Grid expand/collapse body */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isExpanded
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`px-4 pb-4 pt-3 border-t space-y-3 ${
                        isSpace
                          ? 'border-white/12'
                          : isComic
                            ? 'border-[#171717]/15'
                            : isHalloween
                              ? 'border-white/15'
                              : isJunglee
                                ? 'border-[#2D3A29]/15'
                                : 'border-white/15'
                      }`}
                    >
                      {/* Preserved hidden thumbnail wrapper */}
                      <div
                        className={`w-full h-36 overflow-hidden border ${
                          SHOW_ACHIEVEMENT_IMAGES ? 'block' : 'hidden'
                        } ${isSpace ? 'border-white/20 bg-[#08080A]' : 'border-black/20'}`}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover object-top"
                          loading="lazy"
                        />
                      </div>

                      <p
                        className={`font-mono text-[11px] font-bold uppercase tracking-wider ${
                          isSpace
                            ? 'text-[#A1A1AA]'
                            : isComic
                              ? 'text-[#B58B32]'
                              : isHalloween
                                ? 'text-[#FF7518]'
                                : isJunglee
                                  ? 'text-[#4B5842]'
                                  : 'text-white/70'
                        }`}
                      >
                        {item.issuer}
                      </p>
                      <p
                        className={`text-xs leading-relaxed ${
                          isSpace
                            ? 'text-[#D4D4D8]'
                            : isComic
                              ? 'text-[#171717]/80'
                              : isHalloween
                                ? 'text-white/80'
                                : isJunglee
                                  ? 'text-[#1A1A1A]/75'
                                  : 'text-white/80'
                        }`}
                      >
                        {item.description}
                      </p>

                      <div className="pt-1 flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[10px] px-2 py-1 border ${
                            isSpace
                              ? 'border-white/20 text-[#D4D4D8]'
                              : isComic
                                ? 'border-[#171717] bg-[#D9D9D9] text-[#171717] font-bold'
                                : isHalloween
                                  ? 'border-[#FF7518]/60 text-[#FF7518]'
                                  : isJunglee
                                    ? 'border-[#2D3A29]/35 text-[#2D3A29]'
                                    : 'border-white/30 text-white/85'
                          }`}
                        >
                          {item.tag}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            playClick();
                            setModalIdx(idx);
                          }}
                          className={`inline-flex items-center gap-1 font-mono text-[10px] font-black uppercase tracking-widest px-3 py-1.5 border ${
                            isSpace
                              ? 'border-[#F4F4F5] bg-[#F4F4F5] text-[#08080A]'
                              : isComic
                                ? 'border-[#171717] bg-[#171717] text-[#D9B45B]'
                                : isHalloween
                                  ? 'border-[#FF7518] bg-[#FF7518] text-black'
                                  : isJunglee
                                    ? 'border-[#2D3A29] bg-[#2D3A29] text-[#FBFBF8]'
                                    : 'border-white bg-white text-black'
                          }`}
                        >
                          <span>Details</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Empty state */}
      {filtered.length === 0 && (
        <div
          className={`flex flex-col items-center justify-center py-16 sm:py-24 ${
            isSpace
              ? 'border border-white/15 text-[#A1A1AA]'
              : isComic
                ? 'border-2 border-[#888888] text-[#888888]'
                : 'border-2 border-black text-foreground/30'
          }`}
        >
          <Award className="w-10 h-10 mb-3 opacity-20" />
          <p className="font-mono text-sm">No certificates in this category</p>
        </div>
      )}

      {/* ── Single Shared Lightbox Dialog ─────────────────────────── */}
      <Dialog
        open={Boolean(selectedItem)}
        onOpenChange={(open) => {
          if (!open) setModalIdx(null);
        }}
      >
        {selectedItem && (
          <DialogContent
            className={`w-[95vw] ${
              SHOW_ACHIEVEMENT_IMAGES ? 'max-w-5xl' : 'max-w-lg'
            } p-0 rounded-none overflow-hidden max-h-[90vh] overflow-y-auto ${
              isSpace
                ? 'space-shape-hud-modal bg-[#111114] text-[#F4F4F5]'
                : isComic
                  ? 'border-2 sm:border-4 border-[#171717] bg-[#FFFFFF] text-[#171717] shadow-[8px_8px_0px_0px_#B58B32] sm:shadow-[16px_16px_0px_0px_#D9B45B]'
                  : isHalloween
                    ? 'border-2 sm:border-4 border-black bg-white shadow-[8px_8px_0px_0px_#FF7518] sm:shadow-[16px_16px_0px_0px_#FF7518]'
                    : isJunglee
                      ? 'border-2 sm:border-4 border-black bg-white shadow-[8px_8px_0px_0px_#4B5842] sm:shadow-[16px_16px_0px_0px_#4B5842]'
                      : 'border-2 sm:border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,0.6)] sm:shadow-[20px_20px_0px_0px_rgba(0,0,0,0.85)]'
            }`}
          >
            <DialogTitle className="sr-only">{selectedItem.title}</DialogTitle>
            <DialogDescription className="sr-only">
              {selectedItem.issuer} — {selectedItem.category}
            </DialogDescription>
            {isSpace && (
              <span
                aria-hidden="true"
                className="space-3d-slab-chamfer space-3d-slab-modal"
              />
            )}

            <div className="flex flex-col md:flex-row h-full">
              {/* Image panel */}
              <div
                className={`flex-1 items-center justify-center p-3 sm:p-4 min-h-[200px] sm:min-h-[45vh] ${
                  SHOW_ACHIEVEMENT_IMAGES ? 'flex' : 'hidden'
                } ${
                  isSpace
                    ? 'bg-[#08080A]'
                    : isComic
                      ? 'bg-[#D9D9D9]'
                      : 'bg-black/5'
                }`}
              >
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-auto max-h-[50vh] sm:max-h-[72vh] object-contain"
                  loading="lazy"
                />
              </div>

              {/* Details panel */}
              <div
                className={`${
                  SHOW_ACHIEVEMENT_IMAGES
                    ? 'md:w-72 p-4 sm:p-6 border-t-2 md:border-t-0 md:border-l-4'
                    : 'w-full p-5 sm:p-6'
                } flex flex-col justify-between ${
                  isSpace
                    ? 'bg-transparent border-white/15 text-[#F4F4F5]'
                    : isComic
                      ? 'bg-[#FFFFFF] border-[#171717] text-[#171717]'
                      : 'bg-[#FFFFFF] border-black'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-[10px] font-mono font-black px-2 py-1 ${
                        isSpace
                          ? 'bg-[#F4F4F5] text-[#08080A]'
                          : isComic
                            ? 'bg-[#D9B45B] text-[#171717] border border-[#171717]'
                            : isHalloween
                              ? 'bg-black text-[#FF7518] border border-[#FF7518]'
                              : isJunglee
                                ? 'bg-black text-[#8A9A86] border border-[#4B5842]'
                                : 'bg-black text-white'
                      }`}
                    >
                      {selectedItem.category.toUpperCase()}
                    </span>
                    <span
                      className={`font-mono text-xs font-bold ${
                        isSpace
                          ? 'text-[#A1A1AA]'
                          : isComic
                            ? 'text-[#888888]'
                            : isJunglee
                              ? 'text-[#4B5842]'
                              : 'text-foreground/30'
                      }`}
                    >
                      {String((modalIdx ?? 0) + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h2
                    className={`font-black text-lg sm:text-xl leading-tight mb-2 tracking-tight ${
                      isSpace ? 'text-[#F4F4F5]' : 'text-[#171717]'
                    }`}
                  >
                    {selectedItem.title}
                  </h2>
                  <p
                    className={`font-mono text-sm font-semibold mb-1 ${
                      isSpace
                        ? 'text-[#D4D4D8]'
                        : isComic
                          ? 'text-[#171717]'
                          : 'text-foreground/70'
                    }`}
                  >
                    {selectedItem.issuer}
                  </p>
                  <p
                    className={`font-mono text-xs tracking-widest uppercase mb-4 sm:mb-6 ${
                      isSpace
                        ? 'text-[#A1A1AA]'
                        : isComic
                          ? 'text-[#B58B32] font-bold'
                          : isHalloween
                            ? 'text-[#FF7518] font-bold'
                            : isJunglee
                              ? 'text-[#4B5842] font-bold'
                              : 'text-foreground/35'
                    }`}
                  >
                    {selectedItem.date}
                  </p>
                  <p
                    className={`text-sm leading-relaxed ${
                      isSpace
                        ? 'text-[#D4D4D8]'
                        : isComic
                          ? 'text-[#171717]/85'
                          : 'text-foreground/65'
                    }`}
                  >
                    {selectedItem.description}
                  </p>
                </div>

                <div
                  className={`mt-4 sm:mt-6 pt-4 flex items-center justify-between ${
                    isSpace
                      ? 'border-t border-white/15'
                      : isComic
                        ? 'border-t-2 border-[#D9D9D9]'
                        : isJunglee
                          ? 'border-t-2 border-[#4B5842]/30'
                          : 'border-t-2 border-black/10'
                  }`}
                >
                  <span
                    className={`font-mono text-xs px-3 py-1.5 inline-block font-bold tracking-wider ${
                      isSpace
                        ? 'bg-[#F4F4F5] text-[#08080A]'
                        : isComic
                          ? 'bg-[#171717] text-[#D9B45B]'
                          : isJunglee
                            ? 'bg-black text-[#8A9A86] border border-black'
                            : 'bg-black text-white'
                    }`}
                  >
                    {selectedItem.tag}
                  </span>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-widest ${
                      isSpace
                        ? 'text-[#A1A1AA]'
                        : isComic
                          ? 'text-[#888888]'
                          : isJunglee
                            ? 'text-[#4B5842]'
                            : 'text-foreground/30'
                    }`}
                  >
                    Certificate
                  </span>
                </div>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </SectionBlock>
  );
};

export default AchievementsSection;
