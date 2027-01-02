import { PROFILE, SOCIAL_LINKS } from '@/data/constants';
import {
  Github,
  Linkedin,
  Instagram as InstagramIcon,
  BookOpen,
  Mail,
  Heart,
  Twitter,
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import JackOLantern from './halloween/JackOLantern';
import GraveyardTrees from './halloween/GraveyardTrees';
import ZenFooterFrog from '@zen-private/ZenFooterFrog';
import SpaceFooterHorizon from '@space-private/SpaceFooterHorizon';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  github: Github,
  linkedin: Linkedin,
  instagram: InstagramIcon,
  blog: BookOpen,
  email: Mail,
  x: Twitter,
};

const Finale = () => {
  const currentYear = new Date().getFullYear();
  const { isHalloween, isComic, isJunglee, isSpace } = useTheme();

  const baseMarquee = [
    `${PROFILE.shortName} 🚀`,
    'Full Stack Dev | Supabase | React | Blockchain | AI',
    'Designing clean UI/UX + Smart solutions🔖',
    'Exploring tech through Vibe Coding',
  ];

  const comicMarquee = [
    'VOL. 01 // TO BE CONTINUED',
    `${PROFILE.shortName.toUpperCase()} — FULL STACK & AI`,
    'NOIR COMIC PRESS // PRECISION ENGINEERING',
    'CRAFTED IN DEEP BLACK, WHITE & GOLD',
  ];

  const jungleeMarquee = [
    '🎋 ZEN BOTANICAL // MINIMALIST ARCHITECTURE',
    `${PROFILE.shortName.toUpperCase()} — WABI-SABI PRECISION & TIMELESS ENGINEERING`,
    'QUIET PERFORMANCE // FULL STACK & AI',
    'CRAFTED IN ZEN OLIVE, BOTANICAL SAGE & SUMI INK',
  ];

  const spaceMarquee = [
    'CELESTIAL ATLAS // SPACE EDITION',
    `${PROFILE.shortName.toUpperCase()} — FULL STACK & AI`,
    'MONOCHROME BLACK & WHITE LINE-ART',
    'OPEN FOR NEW OPPORTUNITIES',
  ];

  const marqueeTags = isSpace
    ? spaceMarquee
    : isComic
      ? comicMarquee
      : isJunglee
        ? jungleeMarquee
        : isHalloween
          ? [
              '🎃 HAPPY HALLOWEEN 🎃',
              ...baseMarquee,
              'TRICK OR TREAT // CODE & DESIGN 👻',
            ]
          : baseMarquee;

  return (
    <section
      id="finale"
      className={`relative w-full pt-20 overflow-hidden ${
        isSpace
          ? 'bg-[#08080A] border-t border-white/15'
          : isComic
            ? 'bg-[#171717] border-t-8 border-[#171717]'
            : 'bg-white border-t-8 border-black'
      }`}
    >
      {/* Marquee — 2 copies for seamless -50% translate loop */}
      <div
        className={`absolute top-0 left-0 w-full py-4 overflow-hidden flex whitespace-nowrap ${
          isSpace
            ? 'bg-[#111114] border-b border-white/12'
            : isComic
              ? 'bg-[#171717] border-b border-[#888888]/60'
              : isHalloween
                ? 'bg-black border-b-2 border-[#FF7518]'
                : isJunglee
                  ? 'bg-black border-b-2 border-[#4B5842]'
                  : 'bg-black'
        }`}
      >
        <div className="animate-marquee flex items-center shrink-0">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center">
              {marqueeTags.map((tag, idx) => (
                <span
                  key={`${copy}-${idx}`}
                  className={`font-mono text-xs uppercase tracking-[0.3em] mx-10 ${
                    isComic
                      ? idx === 0
                        ? 'text-[#D9B45B] font-black'
                        : 'text-[#D9D9D9] font-bold'
                      : isJunglee
                        ? idx === 0
                          ? 'text-[#8A9A86] font-black'
                          : 'text-white font-bold'
                        : tag.includes('🎃')
                          ? 'text-[#FF7518] font-bold'
                          : 'text-white'
                  }`}
                >
                  {isComic && idx === 0 && (
                    <span className="text-[#FFFFFF] mr-2">◆</span>
                  )}
                  {isJunglee && idx === 0 && (
                    <span className="text-[#4B5842] mr-2">✦</span>
                  )}
                  {tag}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative w-full">
        <GraveyardTrees variant="finale" />
        <div
          className={`relative z-10 max-w-6xl mx-auto px-6 flex flex-col items-center ${
            isJunglee || isSpace ? 'pt-20 pb-4' : 'py-20'
          }`}
        >
          <div className="relative mb-20 text-center">
            <h2
              className={`text-[12vw] md:text-[8vw] font-black uppercase leading-none tracking-tighter absolute -top-1/2 left-1/2 -translate-x-1/2 select-none pointer-events-none whitespace-nowrap ${
                isSpace
                  ? 'text-white/[0.04]'
                  : isComic
                    ? 'text-[#888888]/10'
                    : isJunglee
                      ? 'text-[#4B5842]/10'
                      : 'text-black/5'
              }`}
            >
              {isSpace
                ? 'FIN // ORBIT'
                : isComic
                  ? 'VOL. 01 // FIN.'
                  : isHalloween
                    ? 'BOO & THANKS'
                    : isJunglee
                      ? 'ZEN // FIN.'
                      : 'THANK YOU'}
            </h2>
            <p
              className={`text-xl md:text-3xl font-black uppercase tracking-tight italic z-10 relative ${
                isSpace || isComic ? 'text-[#F4F4F5]' : 'text-black'
              }`}
            >
              Let's build something{' '}
              <span
                className={`px-4 py-1 not-italic rounded-none tracking-normal ${
                  isSpace
                    ? 'bg-[#F4F4F5] text-[#08080A]'
                    : isComic
                      ? 'bg-[#D9B45B] text-[#171717] border-2 border-[#FFFFFF] shadow-[4px_4px_0px_#B58B32]'
                      : isHalloween
                        ? 'text-[#FF7518] bg-black shadow-[3px_3px_0px_#FF7518]'
                        : isJunglee
                          ? 'text-[#8A9A86] bg-black border border-black shadow-[3px_3px_0px_#4B5842]'
                          : 'text-white bg-black'
                }`}
              >
                unforgettable
              </span>{' '}
              together.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full mb-20">
            {SOCIAL_LINKS.map((link) => {
              const Icon = ICON_MAP[link.id];
              if (!Icon) return null;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className={`group flex flex-col items-center justify-center p-8 border transition-all duration-200 rounded-none ${
                    isSpace
                      ? 'border-white/15 bg-[#111114] text-[#F4F4F5] hover:bg-[#F4F4F5] hover:text-[#08080A] hover:border-[#F4F4F5]'
                      : isComic
                        ? 'border-2 comic-panel-white hover:!bg-[#D9B45B] hover:!border-[#171717]'
                        : isHalloween
                          ? 'border-2 border-black bg-white hover:bg-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] hover:border-[#FF7518]'
                          : isJunglee
                            ? 'border-2 border-black bg-white hover:bg-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] hover:border-[#4B5842]'
                            : 'border-2 border-black bg-white hover:bg-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]'
                  }`}
                >
                  <Icon
                    className={`w-8 h-8 transition-colors duration-200 ${
                      isSpace
                        ? 'text-[#F4F4F5] group-hover:text-[#08080A]'
                        : isComic
                          ? 'text-[#171717]'
                          : isHalloween
                            ? 'group-hover:text-[#FF7518]'
                            : isJunglee
                              ? 'group-hover:text-[#8A9A86]'
                              : 'group-hover:text-white'
                    }`}
                  />
                  <span
                    className={`mt-4 font-mono text-xs uppercase tracking-widest font-black transition-colors duration-200 ${
                      isSpace
                        ? 'text-[#F4F4F5] group-hover:text-[#08080A]'
                        : isComic
                          ? 'text-[#171717]'
                          : 'group-hover:text-white'
                    }`}
                  >
                    {link.label}
                  </span>
                </a>
              );
            })}
          </div>

          {/* Archival Colophon Stamp in Comic / Junglee Mode */}
          {isComic && (
            <div className="mb-10 comic-badge-concrete px-4 py-2 text-center select-none">
              <span className="text-[#B58B32]">◆</span>
              <span className="text-[9px] tracking-widest">
                PRESS ARCHIVE // EDITION 01 — VERIFIED PRODUCTION BUILD
              </span>
              <span className="text-[#B58B32]">◆</span>
            </div>
          )}
          {isJunglee && (
            <div className="mb-10 font-mono text-[9px] font-bold tracking-widest border border-black bg-white text-black px-4 py-2 text-center select-none shadow-[3px_3px_0px_#4B5842]">
              <span className="text-[#4B5842] mr-2">✦</span>
              ZEN BOTANICAL // WABI-SABI ENGINEERING &amp; TIMELESS ARCHITECTURE
              <span className="text-[#4B5842] ml-2">✦</span>
            </div>
          )}

          <div className="flex flex-col md:flex-row items-center gap-4 text-center">
            <div
              className={`flex items-center gap-2 px-4 py-2 border rounded-none transition-all ${
                isSpace
                  ? 'bg-[#111114] border-white/25'
                  : isComic
                    ? 'border-2 bg-[#171717] border-[#D9D9D9] shadow-[3px_3px_0px_#B58B32]'
                    : isHalloween
                      ? 'border-2 bg-[#FF7518]/10 border-[#FF7518]'
                      : isJunglee
                        ? 'border-2 bg-[#4B5842]/10 border-[#4B5842]'
                        : 'border-2 bg-green-100 border-green-600'
              }`}
            >
              {isSpace ? (
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-white mr-1 animate-pulse" />
              ) : isComic ? (
                <span className="inline-block w-2 h-2 bg-[#D9B45B] mr-1" />
              ) : isHalloween ? (
                <JackOLantern size={20} interactive={true} />
              ) : isJunglee ? (
                <span className="text-sm mr-1">🎋</span>
              ) : (
                <span className="inline-block w-1.5 h-1.5 bg-green-400 rounded-none mr-1.5 animate-pulse" />
              )}
              <span
                className={`text-[10px] font-black uppercase tracking-widest ${
                  isSpace
                    ? 'text-[#F4F4F5]'
                    : isComic
                      ? 'text-[#FFFFFF]'
                      : isHalloween
                        ? 'text-[#FF7518]'
                        : isJunglee
                          ? 'text-[#4B5842]'
                          : 'text-green-800'
                }`}
              >
                {isComic
                  ? 'Available For New Commissions'
                  : isJunglee
                    ? 'Available For Thoughtful Collaborations'
                    : 'Available for Freelance Projects'}
              </span>
            </div>
            <p
              className={`text-xs font-mono uppercase tracking-widest leading-loose max-w-sm ${
                isSpace
                  ? 'text-[#A1A1AA]'
                  : isComic
                    ? 'text-[#888888]'
                    : 'text-black/70'
              }`}
            >
              Driving Digital Innovation &amp; Building Scalable Tech Products
              🌍
            </p>
          </div>
        </div>

        {/* Full-Bleed Interactive Zen Garden Frog Pond (Zen Botanical only) */}
        <ZenFooterFrog />

        {/* Full-Bleed Interactive Planet Horizon & Mini Astro Bot (Space only) */}
        <SpaceFooterHorizon />
      </div>

      {/* Extreme Bottom Bar */}
      <div
        id="footer-divider"
        className={`w-full pt-10 pb-24 md:pb-10 px-6 mt-auto border-t relative ${
          isSpace
            ? 'bg-[#08080A] border-white/12'
            : isComic
              ? 'bg-[#171717] border-t-2 border-[#B58B32]'
              : 'bg-white border-black/10'
        }`}
      >
        <div
          className={`max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 md:gap-4 ${
            isSpace
              ? 'text-[#A1A1AA]'
              : isComic
                ? 'text-[#D9D9D9]'
                : 'opacity-70'
          }`}
        >
          <p
            className={`text-[10px] md:text-[11px] font-mono uppercase tracking-[0.1em] md:tracking-[0.2em] text-center md:text-left ${
              isSpace
                ? 'text-[#D4D4D8] font-medium'
                : isComic
                  ? 'text-[#D9D9D9] font-medium'
                  : 'text-black'
            }`}
          >
            © {currentYear} {PROFILE.name}{' '}
            {isSpace ? (
              <span className="text-[#A1A1AA] font-medium">
                • Space Edition
              </span>
            ) : isComic ? (
              <span className="text-[#D9B45B] font-bold">
                • Retro Comic Press Edition
              </span>
            ) : isHalloween ? (
              '• 🎃 Spooky Edition'
            ) : isJunglee ? (
              <span className="text-[#4B5842] font-bold">
                • 🎋 Zen Botanical Edition
              </span>
            ) : (
              ''
            )}
          </p>
          <div
            className={`flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[10px] md:text-[11px] font-mono uppercase tracking-[0.1em] md:tracking-[0.2em] text-center md:text-right font-medium ${
              isSpace
                ? 'text-[#D4D4D8]'
                : isComic
                  ? 'text-[#D9D9D9]'
                  : 'text-black'
            }`}
          >
            <span className="whitespace-nowrap">Designed &amp; Engineered</span>
            <span className="flex items-center gap-2">
              <span>with</span>
              <Heart
                className={`w-3.5 h-3.5 inline-block ${
                  isSpace
                    ? 'text-[#F4F4F5] fill-[#F4F4F5]'
                    : isComic
                      ? 'text-[#D9B45B] fill-[#D9B45B]'
                      : isHalloween
                        ? 'text-[#FF7518] fill-[#FF7518]'
                        : isJunglee
                          ? 'text-[#4B5842] fill-[#4B5842]'
                          : 'text-black fill-black animate-heartbeat'
                }`}
              />
              <span>by {PROFILE.alias}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Finale;
