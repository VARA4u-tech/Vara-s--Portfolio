import {
  Binary,
  CircuitBoard,
  Compass,
  Keyboard,
  MoveRight,
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { PROFILE } from '@/data/constants';

import { GAMES, THEMES, type Game } from './commands';

export type Run = (command: string) => void;

const gameIcons = {
  typing: Keyboard,
  guess: Binary,
  trail: CircuitBoard,
  adventure: Compass,
};

export function GameMenu({ run }: { run: Run }) {
  return (
    <div className="term-arcade">
      <div className="term-label">Arcade</div>
      <div className="grid gap-2 sm:grid-cols-2">
        {(Object.keys(GAMES) as Game[]).map((key) => {
          const Icon = gameIcons[key];
          return (
            <button key={key} className="term-game" onClick={() => run(key)}>
              <Icon size={21} className="term-accent" aria-hidden />
              <span className="flex-1">
                <strong className="block">{GAMES[key].name}</strong>
                <span className="term-muted text-xs">{GAMES[key].detail}</span>
              </span>
              <MoveRight size={15} aria-hidden />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Shortcuts({ items, run }: { items: string[]; run: Run }) {
  return (
    <div className="term-shortcuts flex flex-wrap gap-2">
      {items.map((command) => (
        <button
          key={command}
          onClick={() => run(command)}
          className="term-chip"
        >
          {command}
        </button>
      ))}
    </div>
  );
}

export function Welcome({ run }: { run: Run }) {
  const { theme } = useTheme();
  return (
    <div className="term-welcome">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="term-label">Portfolio / {PROFILE.title}</div>
          <h2 className="font-bold tracking-tight text-3xl sm:text-4xl">
            Hi, I’m {PROFILE.alias}
            <span className="term-accent">._</span>
          </h2>
          <p className="term-muted mt-2">Type a command or tap a shortcut.</p>
        </div>
        <button
          aria-label="Wake the terminal mascot"
          className="term-mascot"
          onClick={() => run(THEMES[theme].secret)}
        >
          <svg viewBox="0 0 24 23" aria-hidden shapeRendering="crispEdges">
            <path
              fill="currentColor"
              d="M4 4h16v2h2v11h-2v2h-5v2h3v2H6v-2h3v-2H4v-2H2V6h2z"
            />
            <path fill="var(--screen)" d="M4 7h16v9H4z" />
            <path
              fill="currentColor"
              d="M7 9h2v3H7zM15 9h2v3h-2zM10 13h4v1h-4z"
            />
            {theme === 'junglee' && (
              <path fill="currentColor" d="M11 5V3H8V0h3v2h2V1h4v2h-4v2z" />
            )}
            {theme === 'halloween' && (
              <path fill="currentColor" d="M4 5V0h2v2h2v3zM16 5V2h2V0h2v5z" />
            )}
            {theme === 'comic' && (
              <path
                fill="currentColor"
                d="M3 2h3v1H3zM10 0h2v3h-2zM17 2h4v1h-4z"
              />
            )}
            {theme === 'space' && (
              <path
                fill="currentColor"
                d="M11 1h2v3h-2zM10 0h4v1h-4zM0 10h2v3H0zM22 10h2v3h-2z"
              />
            )}
          </svg>
        </button>
      </div>
      <Shortcuts items={['about', 'skills', 'projects', 'contact']} run={run} />
      <GameMenu run={run} />
      <p className="term-muted text-xs">
        <span className="term-accent"># </span>
        {THEMES[theme].hint}
      </p>
    </div>
  );
}

export function ThemePicker({ run }: { run: Run }) {
  const { theme } = useTheme();
  return (
    <div className="space-y-2">
      <p>Site theme</p>
      <div className="flex flex-wrap gap-2">
        {Object.entries(THEMES).map(([key, item]) => (
          <button
            key={key}
            className="term-chip"
            aria-pressed={key === theme}
            onClick={() => run('theme ' + item.command)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <p className="term-muted">
        {theme === 'default'
          ? 'Classic uses black and white only.'
          : 'Console text only · theme green / amber / white / auto'}
      </p>
    </div>
  );
}
