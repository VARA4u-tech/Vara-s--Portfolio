import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  CornerDownLeft,
  Gamepad2,
  Maximize2,
  Minimize2,
  Palette,
  Terminal as TerminalIcon,
  Trash2,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  playTerminalOpen,
  playTerminalClose,
  playKeyTick,
  playSuccess,
  playError,
  playClick,
} from '@/hooks/useSoundEffects';
import { useTheme } from '@/context/ThemeContext';
import {
  isGame,
  resolveCommand,
  siteTheme,
  suggestions,
  THEMES,
  type Game,
} from './terminal/commands';
import { Welcome } from './terminal/Output';
import { reply } from './terminal/reply';
import './terminal/terminal.css';

const Arcade = lazy(() => import('./terminal/Arcade'));

interface Entry {
  id: number;
  command: string;
  output: ReactNode;
}

// Follow the visible area when the on-screen keyboard covers the layout viewport.
function useTerminalViewport(open: boolean) {
  const panel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const viewport = window.visualViewport;
    if (!open || !viewport) return;
    const update = () => {
      const style = panel.current?.style;
      style?.setProperty('--view-height', viewport.height + 'px');
      style?.setProperty('--view-top', viewport.offsetTop + 'px');
    };
    const frame = requestAnimationFrame(update);
    viewport.addEventListener('resize', update);
    viewport.addEventListener('scroll', update);
    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener('resize', update);
      viewport.removeEventListener('scroll', update);
    };
  }, [open]);
  return panel;
}

const Terminal = () => {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const [ink, setInk] = useState('auto');
  const [welcome, setWelcome] = useState(true);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [game, setGame] = useState<Game | null>(null);
  const [input, setInput] = useState('');
  const commandLog = useRef<string[]>([]);
  const index = useRef(-1);
  const draft = useRef('');
  const id = useRef(0);
  const swipeY = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const panel = useTerminalViewport(open);

  const changeOpen = useCallback((next: boolean) => {
    if (next) playTerminalOpen();
    else {
      playTerminalClose();
      setGame(null);
      setInput('');
      index.current = -1;
    }
    setOpen(next);
  }, []);

  useEffect(() => {
    const toggle = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (
          !event.repeat &&
          !document.querySelector('[aria-label="Loading portfolio"]')
        )
          changeOpen(!open);
      }
    };
    window.addEventListener('keydown', toggle);
    return () => window.removeEventListener('keydown', toggle);
  }, [open, changeOpen]);

  const scrollToResponse = useCallback(() => {
    const log = scrollRef.current;
    if (!log) return;
    // Keep the greeting visible on small screens and start long replies at the command.
    const last = log.lastElementChild;
    log.scrollTop =
      entries.length && last instanceof HTMLElement ? last.offsetTop - 12 : 0;
  }, [entries]);
  useLayoutEffect(() => {
    if (open && !game) scrollToResponse();
  }, [open, game, scrollToResponse]);

  const focusPrompt = () => {
    if (!window.matchMedia('(pointer: coarse)').matches)
      inputRef.current?.focus({ preventScroll: true });
  };

  function run(raw: string) {
    const text = raw.trim();
    if (!text) return;
    const command = resolveCommand(text);
    setInput('');
    index.current = -1;
    commandLog.current = [...commandLog.current.slice(-49), text];

    if (command === 'exit') return changeOpen(false);
    if (isGame(command)) {
      playClick();
      setGame(command);
      return;
    }
    focusPrompt();
    if (command === 'clear' || command === 'home') {
      setEntries([]);
      setWelcome(command === 'home');
      playClick();
      return;
    }

    let output: ReactNode;
    if (command.startsWith('theme ')) {
      const value = command.slice(6);
      const next = siteTheme(value);
      if (next) {
        setTheme(next);
        setInk('auto');
        output = THEMES[next].name + ' selected. ' + THEMES[next].hint;
      } else if (
        ['green', 'amber', 'yellow', 'white', 'auto'].includes(value)
      ) {
        if (theme === 'default' && value !== 'white' && value !== 'auto') {
          output = 'Classic uses black and white only.';
        } else {
          setInk(value === 'yellow' ? 'amber' : value);
          output = 'Console text set to ' + value + '.';
        }
      }
    } else {
      output = reply(command, text, run);
    }
    if (!output) {
      playError();
      output = (
        <span className="term-error">
          Unknown command. Try help, play or theme.
        </span>
      );
    } else playSuccess();
    const entry = { id: ++id.current, command: text, output };
    setEntries((previous) => [...previous.slice(-39), entry]);
  }

  function handleKeys(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    const log = commandLog.current;
    if (event.key === 'Tab' && input && !event.shiftKey) {
      const matches = suggestions.filter((item) =>
        item.startsWith(input.toLowerCase()),
      );
      if (matches.length === 1 && input !== matches[0]) {
        event.preventDefault();
        setInput(matches[0]);
      }
    }
    if (event.key === 'ArrowUp' && log.length) {
      event.preventDefault();
      if (index.current === -1) draft.current = input;
      index.current =
        index.current === -1 ? log.length - 1 : Math.max(0, index.current - 1);
      setInput(log[index.current]);
    } else if (event.key === 'ArrowDown' && index.current !== -1) {
      event.preventDefault();
      if (++index.current >= log.length) index.current = -1;
      setInput(index.current === -1 ? draft.current : log[index.current]);
    }
  }

  function leaveGame() {
    setGame(null);
    requestAnimationFrame(() => {
      if (window.matchMedia('(pointer: coarse)').matches)
        panel.current?.focus({ preventScroll: true });
      else focusPrompt();
    });
  }

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogTrigger asChild>
        <button
          className="term-launch"
          aria-label="Open Terminal"
          title="Terminal (Ctrl / ⌘ + K)"
        >
          <TerminalIcon size={21} />
        </button>
      </DialogTrigger>
      <DialogContent
        ref={panel}
        data-lenis-prevent=""
        data-ink={theme === 'default' ? 'auto' : ink}
        data-maximized={maximized}
        className="vara-terminal !flex flex-col !gap-0 !rounded-none !p-0 !max-w-none !animate-none z-[110] font-mono"
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          if (window.matchMedia('(pointer: coarse)').matches)
            panel.current?.focus({ preventScroll: true });
          else focusPrompt();
          // The portal can mount after the opening layout effect.
          scrollToResponse();
        }}
        onEscapeKeyDown={(event) => {
          if (game) {
            event.preventDefault();
            leaveGame();
          }
        }}
      >
        <DialogDescription className="sr-only">
          Explore Vara’s portfolio or play a game. Escape returns from a game or
          closes the terminal.
        </DialogDescription>
        <div
          className="term-bar"
          onTouchStart={(event) => {
            swipeY.current = event.touches[0].clientY;
          }}
          onTouchEnd={(event) => {
            if (
              swipeY.current !== null &&
              event.changedTouches[0].clientY - swipeY.current > 100
            )
              changeOpen(false);
            swipeY.current = null;
          }}
        >
          <TerminalIcon size={18} aria-hidden className="term-accent" />
          <DialogTitle className="text-sm tracking-tight">
            vara.sh<span className="sr-only"> terminal</span>
          </DialogTitle>
          <span className="term-muted text-xs ml-auto">
            {THEMES[theme].name}
          </span>
          <button
            className="term-icon"
            onClick={() => setMaximized(!maximized)}
            aria-label={maximized ? 'Restore window' : 'Maximize window'}
          >
            {maximized ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
        </div>
        {game && open ? (
          <Suspense
            fallback={
              <p role="status" className="p-5">
                Loading arcade…
              </p>
            }
          >
            <Arcade game={game} leave={leaveGame} />
          </Suspense>
        ) : (
          <>
            <div
              ref={scrollRef}
              role="log"
              aria-label="Terminal history"
              className="term-log terminal-scrollbar"
              onClick={(event) => {
                if (
                  !(event.target as Element).closest('button,a') &&
                  !window.getSelection()?.toString()
                )
                  focusPrompt();
              }}
            >
              {welcome && <Welcome run={run} />}
              {entries.map((entry) => (
                <div key={entry.id} className="space-y-2">
                  <p className="term-accent font-semibold">$ {entry.command}</p>
                  {entry.output}
                </div>
              ))}
            </div>
            <div className="term-tools">
              <button onClick={() => run('help')}>help</button>
              <button onClick={() => run('play')}>
                <Gamepad2 size={16} aria-hidden />
                play
              </button>
              <button onClick={() => run('theme')}>
                <Palette size={15} aria-hidden />
                theme
              </button>
              <button
                className="ml-auto"
                onClick={() => run('clear')}
                aria-label="Clear terminal"
              >
                <Trash2 size={15} />
              </button>
            </div>
            <form
              className="term-prompt"
              onSubmit={(event) => {
                event.preventDefault();
                run(input);
              }}
            >
              <span aria-hidden className="term-accent font-bold">
                <span className="hidden sm:inline">guest@vara:~</span>$
              </span>
              <input
                ref={inputRef}
                aria-label="Terminal input"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                autoCapitalize="none"
                enterKeyHint="send"
                placeholder="Type a command…"
                maxLength={240}
                value={input}
                onChange={(event) => {
                  setInput(event.target.value);
                  index.current = -1;
                  playKeyTick();
                }}
                onKeyDown={handleKeys}
              />
              <button
                type="submit"
                className="term-primary"
                aria-label="Run command"
              >
                <CornerDownLeft size={18} />
              </button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default Terminal;
