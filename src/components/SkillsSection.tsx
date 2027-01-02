import { ScrollReveal } from './ui/ScrollReveal';
import { Code2, Smartphone, Server, Cpu, Wrench, Box } from 'lucide-react';
import SectionBlock from './SectionBlock';
import GithubGraph from './GithubGraph';
import { playHover } from '@/hooks/useSoundEffects';
import {
  useHalloween,
  useComic,
  useJunglee,
  useSpace,
} from '@/context/ThemeContext';
import JackOLantern from './halloween/JackOLantern';
import ComicBurst from './comic/ComicBurst';
import { Sprout } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend Development',
    code: 'SPEC // 01',
    icon: <Code2 className="w-5 h-5" />,
    skills: [
      'React',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Zustand',
      'TanStack Query',
      'Framer Motion',
      'Shadcn UI',
      'Vite',
    ],
  },
  {
    title: 'Mobile Engineering',
    code: 'SPEC // 02',
    icon: <Smartphone className="w-5 h-5" />,
    skills: [
      'Riverpod',
      'Material Design',
      'Mobile UI/UX',
      'Native Integration',
    ],
  },
  {
    title: 'Backend & Database',
    code: 'SPEC // 03',
    icon: <Server className="w-5 h-5" />,
    skills: [
      'Node.js',
      'Firebase',
      'MongoDB',
      'Hive',
      'REST APIs',
      'PostgreSQL',
      'Auth Systems',
    ],
  },
  {
    title: 'Web3 & Intelligence',
    code: 'SPEC // 04',
    icon: <Cpu className="w-5 h-5" />,
    skills: [
      'Aptos',
      'Move Lang',
      'AI Integration',
      'Prompt Engineering',
      'Smart Contracts',
      'Web3.js',
    ],
  },
  {
    title: 'Tools & Ecosystem',
    code: 'SPEC // 05',
    icon: <Wrench className="w-5 h-5" />,
    skills: [
      'Git',
      'GitHub',
      'Figma',
      'Vitest',
      'Vercel',
      'Docker',
      'Postman',
      'Linux CLI',
    ],
  },
];

const SkillsSection = () => {
  const { isHalloween } = useHalloween();
  const { isComic } = useComic();
  const { isJunglee } = useJunglee();
  const { isSpace } = useSpace();

  return (
    <SectionBlock id="skills" title="Technical Arsenal">
      <div className="flex flex-col gap-12">
        {/* Header accent if Halloween active */}
        {isHalloween && (
          <div className="-mt-8 flex items-center gap-2 text-xs font-mono text-[#FF7518]">
            <JackOLantern size={22} interactive={true} />
            <span>// seasonal powerups active</span>
          </div>
        )}
        {/* Header accent if Zen active */}
        {isJunglee && (
          <div className="-mt-8 flex items-center gap-2 text-xs font-mono text-[#4B5842]">
            <Sprout className="w-5 h-5 text-[#8A9A86]" />
            <span>
              // zen botanical architecture &bull; wabi-sabi precision &amp;
              deep roots
            </span>
          </div>
        )}
        {/* Header accent if Space active */}
        {isSpace && (
          <div className="-mt-8 flex items-center gap-2 text-xs font-mono text-[#A1A1AA]">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-white/80" />
            <span>
              // monochrome archival stack &bull; clarity &amp; precision
            </span>
          </div>
        )}

        {/* Skill Modules */}
        <ScrollReveal
          animation="stagger-fade-up"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, idx) => {
            const isConcretePanel = isComic && idx % 2 === 1;

            return (
              <div key={category.title}>
                <div
                  onMouseEnter={playHover}
                  className={`group p-6 h-full relative rounded-none transition-all duration-300 ${
                    isSpace
                      ? 'space-shape-notched-card text-[#F4F4F5]'
                      : isComic
                        ? isConcretePanel
                          ? 'border-2 comic-panel-concrete'
                          : 'border-2 comic-panel-white'
                        : isHalloween
                          ? 'border-2 border-black bg-white shadow-brutal-3d hover:border-[#FF7518] hover:shadow-[6px_6px_0px_0px_#FF7518]'
                          : isJunglee
                            ? 'border-2 border-black bg-white shadow-brutal-3d hover:border-[#4B5842] hover:shadow-[6px_6px_0px_0px_#4B5842]'
                            : 'border-2 border-black bg-white shadow-brutal-3d hover:shadow-brutal-3d-hover'
                  }`}
                >
                  {/* 3D extruded notched back-slab (Space mode only) */}
                  {isSpace && (
                    <span aria-hidden="true" className="space-3d-slab-notched" />
                  )}
                  {/* Minimalist Archival Header Rule in Comic mode */}
                  {isComic && (
                    <div
                      className={`flex items-center justify-between pb-2 mb-4 border-b font-mono text-[9px] font-bold uppercase tracking-widest ${
                        isConcretePanel
                          ? 'border-[#171717]/25 text-[#171717]'
                          : 'border-[#D9D9D9] text-[#888888]'
                      }`}
                    >
                      <span>{category.code}</span>
                      <span className="text-[#B58B32] font-black">
                        ◆ VERIFIED
                      </span>
                    </div>
                  )}

                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className={`p-2 transition-colors rounded-none ${
                        isSpace
                          ? 'border border-white/25 bg-[#08080A] text-[#F4F4F5] group-hover:bg-[#F4F4F5] group-hover:text-[#08080A] group-hover:border-[#F4F4F5]'
                          : isComic
                            ? 'border-2 border-[#171717] bg-[#171717] text-[#D9B45B] group-hover:bg-[#D9B45B] group-hover:text-[#171717]'
                            : isHalloween
                              ? 'border-2 border-black bg-black text-white group-hover:bg-white group-hover:border-[#FF7518] group-hover:text-[#FF7518]'
                              : isJunglee
                                ? 'border-2 border-black bg-black text-white group-hover:bg-white group-hover:border-[#4B5842] group-hover:text-[#8A9A86]'
                                : 'border-2 border-black bg-black text-white group-hover:bg-white group-hover:text-black'
                      }`}
                    >
                      {category.icon}
                    </div>
                    <h3
                      className={`font-mono text-sm font-bold uppercase tracking-wide flex items-center justify-between flex-1 ${
                        isSpace ? 'text-[#F4F4F5]' : 'text-[#171717]'
                      }`}
                    >
                      <span>{category.title}</span>
                      {isHalloween && (
                        <span className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity text-[#FF7518]">
                          🦇
                        </span>
                      )}
                      {isJunglee && (
                        <span className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity text-[#4B5842]">
                          🎋
                        </span>
                      )}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-2 py-1 text-[11px] font-mono transition-all duration-200 cursor-default rounded-none ${
                          isSpace
                            ? 'border border-white/15 text-[#D4D4D8] hover:border-white hover:bg-[#F4F4F5] hover:text-[#08080A]'
                            : isComic
                              ? `border border-[#171717] font-bold ${
                                  isConcretePanel
                                    ? 'bg-[#FFFFFF] text-[#171717]'
                                    : 'bg-[#D9D9D9] text-[#171717]'
                                } hover:bg-[#D9B45B] hover:border-[#171717]`
                              : isHalloween
                                ? 'border border-black/10 hover:border-[#FF7518] hover:text-[#FF7518]'
                                : isJunglee
                                  ? 'border border-black/15 hover:border-[#4B5842] hover:text-[#4B5842]'
                                  : 'border border-black/10 hover:border-black hover:bg-black/5'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Final "Always Learning" Card */}
          <div>
            <div
              onMouseEnter={playHover}
              className={`h-full p-6 flex flex-col items-center justify-center text-center transition-all duration-300 ${
                isSpace
                  ? 'space-shape-dashed-3d rounded-none border border-dashed border-white/30 bg-[#111114] text-[#A1A1AA] hover:border-white hover:text-[#F4F4F5]'
                  : isComic
                    ? 'rounded-none border-2 comic-panel-dark'
                    : isHalloween
                      ? 'rounded-none border-2 border-black bg-black/5 opacity-60 hover:opacity-100 hover:border-[#FF7518] hover:shadow-[6px_6px_0px_0px_#FF7518]'
                      : isJunglee
                        ? 'rounded-none border-2 border-black bg-black/5 opacity-60 hover:opacity-100 hover:border-[#4B5842] hover:shadow-[6px_6px_0px_0px_#4B5842]'
                        : 'rounded-none border-2 border-black bg-black/5 opacity-60 hover:opacity-100'
              }`}
            >
              {isComic ? (
                <div className="mb-4">
                  <ComicBurst
                    text="NEXT"
                    size={50}
                    color="gold"
                    interactive={false}
                  />
                </div>
              ) : isHalloween ? (
                <JackOLantern size={32} interactive={true} className="mb-4" />
              ) : isJunglee ? (
                <Sprout className="w-8 h-8 mb-4 text-[#4B5842]" />
              ) : (
                <Box
                  className={`w-8 h-8 mb-4 ${
                    isSpace ? 'text-[#A1A1AA]' : 'opacity-20'
                  }`}
                />
              )}
              <p
                className={`font-mono text-[10px] uppercase tracking-[0.2em] font-medium ${
                  isSpace
                    ? 'text-[#A1A1AA]'
                    : isComic
                      ? 'text-[#D9D9D9]'
                      : isJunglee
                        ? 'text-[#4B5842]'
                        : ''
                }`}
              >
                {isJunglee
                  ? '// Cultivating Knowledge...'
                  : '// Always Learning...'}
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Activity Section */}
        <div
          className={`w-full pt-12 border-dashed ${
            isSpace
              ? 'border-t border-white/20'
              : isComic
                ? 'border-t-4 border-[#888888]'
                : isJunglee
                  ? 'border-t-4 border-[#4B5842]/40'
                  : 'border-t-4 border-black'
          }`}
        >
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-4">
              <h3
                className={`text-sm font-mono font-bold uppercase tracking-[0.2em] flex items-center gap-2 ${
                  isSpace ? 'text-[#F4F4F5]' : ''
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-none ${
                    isSpace
                      ? 'bg-white animate-pulse'
                      : isComic
                        ? 'bg-[#D9B45B]'
                        : isHalloween
                          ? 'bg-[#FF7518] animate-pulse'
                          : isJunglee
                            ? 'bg-[#4B5842] animate-pulse'
                            : 'bg-green-500 animate-pulse'
                  }`}
                />
                Live Pulse
              </h3>
              <div
                className={`flex-1 ${
                  isSpace
                    ? 'h-[1px] bg-white/15'
                    : isComic
                      ? 'h-[2px] bg-[#888888]/40'
                      : isJunglee
                        ? 'h-[2px] bg-[#4B5842]/30'
                        : 'h-[2px] bg-black/10'
                }`}
              />
            </div>
            <GithubGraph />
          </div>
        </div>
      </div>
    </SectionBlock>
  );
};

export default SkillsSection;
