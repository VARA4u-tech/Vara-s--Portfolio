import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { playClick, playSuccess } from '@/hooks/useSoundEffects';
import { bestScore, GAMES, type Game } from './commands';
import ByteTrail from './ByteTrail';

interface Controls {
  restart: () => void;
  leave: () => void;
}

function GamePrompt({
  numeric = false,
  leave,
  submit,
}: {
  numeric?: boolean;
  leave: () => void;
  submit: (value: string) => void;
}) {
  const [value, setValue] = useState('');
  return (
    <form
      className="term-prompt"
      onSubmit={(event) => {
        event.preventDefault();
        const answer = value.trim().toLowerCase();
        if (!answer) return;
        if (answer === 'quit' || answer === 'exit') leave();
        else submit(answer);
        setValue('');
      }}
    >
      <span className="term-accent" aria-hidden>
        &gt;
      </span>
      <input
        aria-label={numeric ? 'Your guess' : 'Your choice'}
        inputMode={numeric ? 'numeric' : 'text'}
        enterKeyHint="go"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        placeholder={numeric ? 'Your guess' : 'Type a choice…'}
        maxLength={40}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <button type="submit" className="term-primary">
        {numeric ? 'Guess' : 'Go'}
      </button>
    </form>
  );
}

function NumberHunt({ restart, leave }: Controls) {
  const [target] = useState(() => 1 + Math.floor(Math.random() * 100));
  const [range, setRange] = useState([1, 100]);
  const [tries, setTries] = useState(0);
  const [message, setMessage] = useState(
    'I picked a whole number. Can you find it in seven guesses?',
  );
  const [low, high] = range;
  const won = low > high;

  function guess(value: string) {
    const number = Number(value);
    if (!/^\d+$/.test(value) || number < low || number > high) {
      setMessage('Enter a whole number from ' + low + ' to ' + high + '.');
      return;
    }
    setTries(tries + 1);
    if (number === target) {
      bestScore('guess', tries + 1);
      playSuccess();
      setRange([1, 0]);
      setMessage('Found it! The number was ' + target + '.');
    } else {
      playClick();
      setRange(number < target ? [number + 1, high] : [low, number - 1]);
      setMessage(
        number +
          (number < target
            ? ' is too low. Go higher.'
            : ' is too high. Go lower.'),
      );
    }
  }

  return (
    <>
      <div className="term-round text-center" role="status">
        <div className="term-label justify-center">
          {tries} {tries === 1 ? 'guess' : 'guesses'} ·{' '}
          {won ? 'Correct' : 'Possible range'}
        </div>
        <p className="text-4xl sm:text-6xl font-bold term-accent">
          {won ? target : low + ' – ' + high}
        </p>
        {!won && (
          <div className="h-2 bg-white/10" aria-hidden>
            <div
              className="h-full bg-[var(--accent-ink)] origin-left"
              style={{
                transform:
                  'translateX(' +
                  (low - 1) +
                  '%) scaleX(' +
                  (high - low + 1) / 100 +
                  ')',
              }}
            />
          </div>
        )}
        <p>{message}</p>
        {won && (
          <button className="term-primary" onClick={restart}>
            Play again
          </button>
        )}
      </div>
      {!won && <GamePrompt numeric submit={guess} leave={leave} />}
    </>
  );
}

const phrases = {
  default: [
    'small tools solve big problems',
    'the best code is easy to read',
    'keep the cursor blinking',
  ],
  junglee: [
    'bamboo sways beside the pond',
    'a green leaf drifts downstream',
    'quiet roots hold the garden',
  ],
  halloween: [
    'a ghost hid inside the keyboard',
    'the moon is full of tiny bats',
    'midnight bugs haunt the code',
  ],
  comic: [
    'a bold hero saves the last panel',
    'golden sparks light up the city',
    'the ink dries before dawn',
  ],
  space: [
    'white ink traces a silent ring',
    'orbit steady at four hundred eight km',
    'stars stay sharp in pure black void',
  ],
};

function TypeSprint({
  restart,
  round,
}: {
  restart: () => void;
  round: number;
}) {
  const { theme } = useTheme();
  const [phrase] = useState(
    () => phrases[theme][round % phrases[theme].length],
  );
  const [typed, setTyped] = useState('');
  const started = useRef<number | null>(null);
  const hits = useRef(0);
  const misses = useRef(0);
  const [result, setResult] = useState<{
    wpm: number;
    accuracy: number;
  } | null>(null);

  function type(next: string) {
    const now = performance.now();
    if (next && started.current === null) started.current = now;
    // Count fresh keystrokes, including corrections. Backspace isn't a failed keystroke.
    let first = 0;
    while (first < next.length && next[first] === typed[first]) first++;
    let end = next.length;
    let previous = typed.length;
    while (
      end > first &&
      previous > first &&
      next[end - 1] === typed[previous - 1]
    ) {
      end--;
      previous--;
    }
    for (let i = first; i < end; i++) {
      hits.current++;
      if (next[i] !== phrase[i]) misses.current++;
    }
    setTyped(next);
    if (next === phrase && started.current !== null) {
      const elapsed = Math.max(1000, now - started.current);
      const wpm = Math.round((phrase.length * 12000) / elapsed);
      const accuracy = Math.round((1 - misses.current / hits.current) * 100);
      setResult({ wpm, accuracy });
      bestScore('typing', wpm);
      playSuccess();
    }
  }

  return (
    <>
      <div className="term-round">
        <p className="term-label">
          {result
            ? 'Finish'
            : typed
              ? 'Typing…'
              : 'Timer starts on your first key'}
        </p>
        <p
          className="text-xl sm:text-2xl leading-relaxed whitespace-pre-wrap"
          aria-label={phrase}
        >
          {Array.from(phrase, (letter, i) => (
            <span
              aria-hidden
              key={i}
              className={
                i === typed.length
                  ? 'underline underline-offset-4'
                  : i >= typed.length
                    ? 'term-muted'
                    : letter === typed[i]
                      ? 'term-accent'
                      : 'term-error bg-red-400/20'
              }
            >
              {letter}
            </span>
          ))}
        </p>
        {result ? (
          <div className="space-y-4" role="status">
            <p className="text-lg">
              {result.wpm} WPM · {result.accuracy}% accuracy
            </p>
            <button className="term-primary" onClick={restart}>
              Next phrase
            </button>
          </div>
        ) : (
          <p className="term-muted text-xs">
            Match the line exactly. Correct any highlighted mistakes to finish.
          </p>
        )}
      </div>
      {!result && (
        <div className="term-prompt">
          <span className="term-accent" aria-hidden>
            &gt;
          </span>
          <input
            aria-label="Type the phrase"
            placeholder="Start typing…"
            value={typed}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            autoCapitalize="none"
            onPaste={(event) => event.preventDefault()}
            onDrop={(event) => event.preventDefault()}
            maxLength={phrase.length}
            onChange={(event) => type(event.target.value)}
          />
        </div>
      )}
    </>
  );
}

interface Scene {
  text: string;
  choices: Record<string, string>;
}
const story: Record<string, Scene> = {
  lobby: {
    text: 'The studio is locked. A tiny cursor blinks on the door. A paper map points to the rooftop and the lab.',
    choices: { rooftop: 'roof', lab: 'lab' },
  },
  roof: {
    text: 'A sleepy robot is watering the antenna. It offers you a brass key in exchange for a joke.',
    choices: { joke: 'key', listen: 'signal', downstairs: 'lobby' },
  },
  lab: {
    text: 'A dusty monitor asks for a password. A sticky note reads “The answer to everything”.',
    choices: { '42': 'secret', '1234': 'locked', back: 'lobby' },
  },
  locked: {
    text: 'The monitor sighs. “You can do better than that.”',
    choices: { retry: 'lab', rooftop: 'roof' },
  },
  key: {
    text: '“Why did the function leave? It had a return ticket.” The robot snorts. The key turns, and the door opens onto sunrise.',
    choices: {},
  },
  signal: {
    text: 'You tune in to the antenna. A voice asks if you have time for one more adventure.',
    choices: { answer: 'space', decline: 'roof' },
  },
  space: {
    text: 'The rooftop lifts off. Your first bug report from orbit says “Gravity missing.” You mark it as a feature.',
    choices: {},
  },
  secret: {
    text: 'The screen folds into a doorway. Inside is the original source code for Monday. You comment it out.',
    choices: {},
  },
};

function Adventure({ restart, leave }: Controls) {
  const [room, setRoom] = useState('lobby');
  const [error, setError] = useState(false);
  const scene = story[room];
  const options = Object.keys(scene.choices);
  function choose(word: string) {
    if (!options.includes(word)) {
      setError(true);
      return;
    }
    const next = scene.choices[word];
    if (!Object.keys(story[next].choices).length) playSuccess();
    else playClick();
    setRoom(next);
    setError(false);
  }

  return (
    <>
      <div className="term-round">
        <div role="status">
          <div className="term-label">
            {options.length ? 'Midnight / ' + room : 'Ending / ' + room}
          </div>
          <p className="sm:text-lg leading-relaxed">{scene.text}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {options.map((word) => (
            <button
              key={word}
              className="term-chip"
              onClick={() => choose(word)}
            >
              {word}
            </button>
          ))}
          {!options.length && (
            <button className="term-primary" onClick={restart}>
              Find another ending
            </button>
          )}
        </div>
        {error && (
          <p role="alert" className="term-error">
            Choose one of the words above.
          </p>
        )}
      </div>
      {!!options.length && <GamePrompt submit={choose} leave={leave} />}
    </>
  );
}

export default function Arcade({
  game,
  leave,
}: {
  game: Game;
  leave: () => void;
}) {
  const [round, setRound] = useState(0);
  const body = useRef<HTMLDivElement>(null);
  const restart = () => setRound((value) => value + 1);

  useLayoutEffect(() => {
    const target = window.matchMedia('(pointer: coarse)').matches
      ? null
      : body.current?.querySelector('input');
    (target ?? body.current)?.focus({ preventScroll: true });
  }, [round]);

  return (
    <>
      <div className="term-gamebar">
        <button
          className="term-icon"
          aria-label="Back to terminal"
          onClick={leave}
        >
          <ArrowLeft size={18} />
        </button>
        <h2 className="font-bold term-accent">{GAMES[game].name}</h2>
        <button
          className="term-icon"
          aria-label="Restart game"
          onClick={restart}
        >
          <RotateCcw size={17} />
        </button>
      </div>
      <div className="term-body" ref={body} key={round} tabIndex={-1}>
        {game === 'guess' && <NumberHunt restart={restart} leave={leave} />}
        {game === 'typing' && <TypeSprint restart={restart} round={round} />}
        {game === 'adventure' && <Adventure restart={restart} leave={leave} />}
        {game === 'trail' && <ByteTrail restart={restart} />}
      </div>
    </>
  );
}
