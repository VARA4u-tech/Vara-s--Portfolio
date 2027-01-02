import { ArrowUpRight } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '@/data/constants';
import { PROJECTS } from '@/data/projects';
import { bestScore, HELP } from './commands';
import { GameMenu, Shortcuts, ThemePicker, type Run } from './Output';
const files = ['README.md', 'experience.txt', 'education.txt', 'roadmap.sh'];
const fortunes = [
  'The bug is in the line you’re sure is correct.',
  'A good variable name will save you three comments.',
  'Your next breakthrough is one walk away.',
  'A tiny side project will teach you a very big lesson.',
];

// Responses are created once per submission so random rolls stay in the transcript.
export function reply(command: string, raw: string, run: Run) {
  const [name, ...args] = command.split(' ');
  if (name === 'roll') {
    const sides = args.length ? Number(args.join(' ')) : 6;
    if (!Number.isInteger(sides) || sides < 2 || sides > 1000)
      return 'Try roll 2 through roll 1000.';
    return (
      'You rolled ' +
      (Math.floor(Math.random() * sides) + 1) +
      ' on a ' +
      sides +
      '-sided die.'
    );
  }
  if (name === 'echo') return raw.slice(4).trim() || '…echo…';
  if (name === 'projects') {
    const tag = args.join(' ');
    const matches =
      tag && tag !== 'all'
        ? PROJECTS.filter((p) => p.categories.some((c) => c === tag))
        : PROJECTS;
    return (
      <div className="space-y-2">
        <div className="term-label">
          {tag
            ? matches.length + ' matches'
            : 'Recent work · ' + PROJECTS.length + ' projects'}
        </div>
        {(tag ? matches : matches.slice(0, 4)).map((project) => (
          <a
            key={project.title}
            href={project.liveUrl || project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block py-1"
          >
            {project.title}{' '}
            <ArrowUpRight className="inline" size={14} aria-hidden />
            <span className="term-muted block text-xs">{project.tagline}</span>
          </a>
        ))}
        <Shortcuts
          items={[
            'projects all',
            'projects ai',
            'projects web',
            'projects mobile',
            'projects ecommerce',
          ]}
          run={run}
        />
      </div>
    );
  }
  switch (command) {
    case 'help':
      return (
        <div>
          <p className="term-muted mb-2">
            ↑ ↓ History · Tab to complete · Esc to go back
          </p>
          {Object.entries(HELP).map(([key, description]) => (
            <button key={key} className="term-help" onClick={() => run(key)}>
              <span className="term-accent">{key}</span>
              <span>{description}</span>
            </button>
          ))}
          <p className="mt-2">
            Play directly with typing, guess, trail or adventure.
          </p>
        </div>
      );
    case 'hello':
      return 'Hello! Ask me about my work, or type play for a quick game.';
    case 'about':
      return (
        <div className="space-y-2">
          <p>
            I’m {PROFILE.name}, a {PROFILE.title} building web and mobile apps.
            I like turning everyday problems into small, useful tools.
          </p>
          <Shortcuts
            items={['experience', 'education', 'projects']}
            run={run}
          />
        </div>
      );
    case 'skills':
      return (
        <div>
          <p>Web · React, TypeScript, Tailwind CSS, Framer Motion</p>
          <p>Mobile · Flutter, Riverpod, Hive</p>
          <p>Backend · Node.js, PostgreSQL, Firebase, Supabase</p>
          <p>Also exploring · AI integrations and Aptos Move</p>
        </div>
      );
    case 'contact':
      return (
        <div>
          <a href={'mailto:' + PROFILE.email}>{PROFILE.email}</a>
          <div className="flex flex-wrap gap-x-4">
            {SOCIAL_LINKS.filter((link) => link.id !== 'email').map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>
      );
    case 'ls':
    case 'ls -a':
      return (
        <Shortcuts
          items={(command === 'ls' ? files : [...files, '.secret']).map(
            (file) => 'cat ' + file,
          )}
          run={run}
        />
      );
    case 'cat experience.txt':
      return 'Full-stack web and AI internship at Apprito Technologies, freelance development for AOTMS and Academy of Tech Masters, and a generative AI internship at Blackbuck Engineers.';
    case 'cat education.txt':
      return 'MCA · DVR & Dr. HS MIC College of Technology. B.Sc. in Mathematics, Statistics & Computer Science · Gowtham Degree College.';
    case 'cat roadmap.sh':
      return 'On my workbench · developer tools, AI assistants and mobile experiences.';
    case 'play':
      return <GameMenu run={run} />;
    case 'theme':
      return <ThemePicker run={run} />;
    case 'scores':
      return (
        <div>
          <p>Type Sprint · {bestScore('typing') || '—'} WPM</p>
          <p>Number Hunt · {bestScore('guess') || '—'} guesses</p>
          <p>Byte Trail · {bestScore('trail')} / 12 sparks</p>
        </div>
      );
    case 'fortune':
      return fortunes[Math.floor(Math.random() * fortunes.length)];
    case 'coffee':
      return 'c[_]  Espresso compiled. Sleep dependency missing.';
    case 'bloom':
      return '·  →  ʏ  →  ✿   Your little terminal garden is flowering.';
    case 'boo':
      return 'A ghost just pushed a commit. No body, just a message.';
    case 'pow':
      return '★ KAPOW! ★  The semicolon strikes back in issue #02.';
    case 'orbit':
      return '·  +  ˚  ○  —  ✦   Orbit steady at 408 km. All systems monochrome.';
    case '42':
      return 'The answer is correct. Still looking for the question.';
    case 'sudo make me a sandwich':
      return '🥪  One club sandwich, with extra privileges.';
    case 'secret':
      return (
        <div className="space-y-2">
          <p>
            You found the hidden file. Try the secret commands from each theme.
          </p>
          <Shortcuts
            items={[
              'coffee',
              'bloom',
              'boo',
              'pow',
              'orbit',
              'sudo make me a sandwich',
            ]}
            run={run}
          />
        </div>
      );
    default:
      return null;
  }
}
