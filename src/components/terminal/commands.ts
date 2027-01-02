import type { SiteTheme } from '@/context/ThemeContext';

export const THEMES = {
  default: {
    name: 'Classic',
    command: 'classic',
    secret: 'coffee',
    hint: 'Try coffee for a refill.',
  },
  junglee: {
    name: 'Zen Botanical',
    command: 'zen',
    secret: 'bloom',
    hint: 'Try bloom to plant a seed.',
  },
  halloween: {
    name: 'Halloween',
    command: 'halloween',
    secret: 'boo',
    hint: 'Try boo after dark.',
  },
  comic: {
    name: 'Retro Comic',
    command: 'comic',
    secret: 'pow',
    hint: 'Try pow for a secret panel.',
  },
  space: {
    name: 'Space',
    command: 'space',
    secret: 'orbit',
    hint: 'Try orbit to chart a star.',
  },
} satisfies Record<
  SiteTheme,
  { name: string; command: string; secret: string; hint: string }
>;

export const GAMES = {
  typing: { name: 'Type Sprint', detail: 'Race the clock' },
  guess: { name: 'Number Hunt', detail: 'Find the hidden number' },
  trail: { name: 'Byte Trail', detail: 'Collect 12 sparks' },
  adventure: { name: 'After Hours', detail: 'Choose your path' },
};
export type Game = keyof typeof GAMES;

export function isGame(command: string): command is Game {
  return Object.prototype.hasOwnProperty.call(GAMES, command);
}

export const HELP = {
  about: 'Meet Vara',
  skills: 'Explore my stack',
  projects: 'Browse my latest work',
  contact: 'Email and social links',
  ls: 'List files to read with cat',
  play: 'Pick a mini-game',
  scores: 'Personal bests on this device',
  theme: 'Switch the site theme',
  fortune: 'Read a developer fortune',
  roll: 'Roll a die, e.g. roll 20',
  home: 'Restore the welcome screen',
  clear: 'Clear the screen',
  exit: 'Close the terminal',
};

const aliases = new Map([
  ['games', 'play'],
  ['game', 'play'],
  ['snake', 'trail'],
  ['type', 'typing'],
  ['quest', 'adventure'],
  ['guessing', 'guess'],
  ['?', 'help'],
  ['quit', 'exit'],
  ['experience', 'cat experience.txt'],
  ['education', 'cat education.txt'],
  ['cat readme.md', 'about'],
  ['cat .secret', 'secret'],
  ['whoami', 'about'],
  ['cls', 'clear'],
]);

export const suggestions = [
  ...Object.keys(HELP),
  ...Object.keys(GAMES),
  ...Object.keys(GAMES).map((game) => 'play ' + game),
  ...Object.values(THEMES).map((theme) => 'theme ' + theme.command),
  'cat readme.md',
  'cat experience.txt',
  'cat education.txt',
  'cat roadmap.sh',
];

export function resolveCommand(raw: string) {
  const text = raw.trim().toLowerCase().replace(/\s+/g, ' ');
  const game = text.replace(/^play /, '');
  const name = aliases.get(game) ?? game;
  if (isGame(name)) return name;
  if (aliases.has(text)) return aliases.get(text)!;
  if (/^(cat|ls|theme|roll|projects|play|echo|sudo)\b/.test(text)) return text;
  if (/^(hi|hello|hey|greetings)\b/.test(text)) return 'hello';
  if (/\b(contact|email|reach|hire|github|linkedin)\b/.test(text))
    return 'contact';
  if (/\b(skills?|stack|tech|technologies|languages?|frameworks?)\b/.test(text))
    return 'skills';
  if (/\b(projects?|work|apps?|site|portfolio)\b/.test(text)) return 'projects';
  if (/\b(who|about|author|creator|developer)\b/.test(text)) return 'about';
  return text;
}

export function siteTheme(input: string): SiteTheme | undefined {
  return (Object.keys(THEMES) as SiteTheme[]).find((key) =>
    [key, THEMES[key].name.toLowerCase(), THEMES[key].command].includes(input),
  );
}

export function bestScore(game: Game, score?: number) {
  const key = 'vara_terminal_' + game;
  try {
    const saved = Number(localStorage.getItem(key));
    const best = Number.isSafeInteger(saved) && saved > 0 ? saved : 0;
    if (score && (!best || (game === 'guess' ? score < best : score > best))) {
      localStorage.setItem(key, String(score));
      return score;
    }
    return best;
  } catch {
    // Private browsing can disable storage. A round still works without it.
    return score ?? 0;
  }
}
