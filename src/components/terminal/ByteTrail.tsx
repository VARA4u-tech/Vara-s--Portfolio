import { useEffect, useReducer, useRef } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { playClick, playSuccess } from '@/hooks/useSoundEffects';
import { bestScore } from './commands';

const size = 14;
const start = 7 * size + 6;
const directions = {
  up: { delta: -size, Icon: ArrowUp },
  down: { delta: size, Icon: ArrowDown },
  left: { delta: -1, Icon: ArrowLeft },
  right: { delta: 1, Icon: ArrowRight },
};
type Turn = keyof typeof directions;
const keys = new Map<string, Turn>([
  ['arrowup', 'up'],
  ['w', 'up'],
  ['arrowdown', 'down'],
  ['s', 'down'],
  ['arrowleft', 'left'],
  ['a', 'left'],
  ['arrowright', 'right'],
  ['d', 'right'],
]);

interface Board {
  cells: number[];
  heading: number;
  next: number;
  spark: number;
  status: 'ready' | 'running' | 'paused' | 'lost' | 'won';
}
const initial: Board = {
  cells: [start, start - 1, start - 2],
  heading: 1,
  next: 1,
  spark: start + 4,
  status: 'ready',
};
type Action =
  | { type: 'turn'; turn: Turn }
  | { type: 'tick'; random: number }
  | { type: 'pause' | 'toggle' };

function advance(board: Board, action: Action): Board {
  const { status, next, cells, spark } = board;
  if (status === 'lost' || status === 'won') return board;
  switch (action.type) {
    case 'toggle':
      return { ...board, status: status === 'running' ? 'paused' : 'running' };
    case 'pause':
      return status === 'running' ? { ...board, status: 'paused' } : board;
    case 'turn': {
      const delta = directions[action.turn].delta;
      if (delta === -board.heading) return board;
      return { ...board, next: delta, status: 'running' };
    }
    case 'tick': {
      if (status !== 'running') return board;
      const x = ((cells[0] % size) + (next % size) + size) % size;
      const y =
        (Math.floor(cells[0] / size) + Math.trunc(next / size) + size) % size;
      const head = y * size + x;
      const collected = head === spark;
      const tail = collected ? cells : cells.slice(0, -1);
      if (tail.includes(head)) return { ...board, status: 'lost' };
      const updated = [head, ...tail];
      if (!collected) return { ...board, cells: updated, heading: next };
      const free = Array.from({ length: size * size }, (_, i) => i).filter(
        (i) => !updated.includes(i),
      );
      return {
        ...board,
        cells: updated,
        heading: next,
        spark: free[Math.floor(action.random * free.length)],
        status:
          updated.length === initial.cells.length + 12 ? 'won' : 'running',
      };
    }
  }
}

export default function ByteTrail({ restart }: { restart: () => void }) {
  const [board, dispatch] = useReducer(advance, initial);
  const touch = useRef<[number, number] | null>(null);
  const { cells, status, spark } = board;
  const score = cells.length - initial.cells.length;
  const running = status === 'running';
  const done = status === 'won' || status === 'lost';
  const action = done
    ? 'Play again'
    : running
      ? 'Pause'
      : status === 'paused'
        ? 'Resume'
        : 'Start';
  const Icon = done ? RotateCcw : running ? Pause : Play;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(
      () => dispatch({ type: 'tick', random: Math.random() }),
      240,
    );
    return () => window.clearInterval(timer);
  }, [running]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const turn = keys.get(event.key.toLowerCase());
      if (turn) {
        event.preventDefault();
        dispatch({ type: 'turn', turn });
      } else if (
        event.key === ' ' &&
        !(event.target instanceof HTMLButtonElement)
      ) {
        event.preventDefault();
        if (!event.repeat) dispatch({ type: 'toggle' });
      }
    }
    const pause = () => dispatch({ type: 'pause' });
    window.addEventListener('keydown', onKey);
    window.addEventListener('blur', pause);
    document.addEventListener('visibilitychange', pause);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('blur', pause);
      document.removeEventListener('visibilitychange', pause);
    };
  }, []);

  useEffect(() => {
    if (score) {
      bestScore('trail', score);
      if (score === 12) playSuccess();
      else playClick();
    }
  }, [score]);

  return (
    <div className="term-trail">
      <div
        className="term-trail-grid"
        onTouchStart={(event) => {
          const { clientX, clientY } = event.touches[0];
          touch.current = [clientX, clientY];
        }}
        onTouchEnd={(event) => {
          if (!touch.current) return;
          const [x, y] = touch.current;
          touch.current = null;
          const dx = event.changedTouches[0].clientX - x;
          const dy = event.changedTouches[0].clientY - y;
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 14) return;
          const turn =
            Math.abs(dx) > Math.abs(dy)
              ? dx > 0
                ? 'right'
                : 'left'
              : dy > 0
                ? 'down'
                : 'up';
          dispatch({ type: 'turn', turn });
        }}
      >
        <svg
          viewBox="0 0 140 140"
          className="w-full"
          role="img"
          aria-label="Collect the diamonds and avoid your trail"
        >
          <defs>
            <pattern
              id="term-dots"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="5" cy="5" r=".7" fill="currentColor" opacity=".22" />
            </pattern>
          </defs>
          <rect width="140" height="140" fill="url(#term-dots)" />
          {cells.map((cell, i) => (
            <rect
              key={cell}
              x={(cell % size) * 10 + 1}
              y={Math.floor(cell / size) * 10 + 1}
              width="8"
              height="8"
              fill="var(--accent-ink)"
              opacity={i === 0 ? 1 : 0.55}
            />
          ))}
          <path
            transform={
              'translate(' +
              (spark % size) * 10 +
              ' ' +
              Math.floor(spark / size) * 10 +
              ')'
            }
            d="M5 0 10 5 5 10 0 5Z"
            fill="white"
          />
        </svg>
      </div>
      <div className="term-trail-controls">
        <p className="term-accent font-bold" role="status">
          {status === 'won'
            ? 'You win!'
            : status === 'lost'
              ? 'Trail crossed!'
              : status === 'paused'
                ? 'Paused'
                : 'Sparks'}{' '}
          · {score}/12
        </p>
        <p className="text-xs term-muted">
          Swipe or use arrows / WASD. Wrap through walls. Avoid your trail.
        </p>
        <div className="term-pad">
          {(Object.keys(directions) as Turn[]).map((turn) => {
            const Arrow = directions[turn].Icon;
            return (
              <button
                key={turn}
                className="term-chip"
                style={{ gridArea: turn }}
                aria-label={'Move ' + turn}
                disabled={done}
                onClick={() => dispatch({ type: 'turn', turn })}
              >
                <Arrow size={19} />
              </button>
            );
          })}
          <button
            className="term-primary"
            style={{ gridArea: 'center' }}
            aria-label={action}
            title={action}
            onClick={() => (done ? restart() : dispatch({ type: 'toggle' }))}
          >
            <Icon size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}
