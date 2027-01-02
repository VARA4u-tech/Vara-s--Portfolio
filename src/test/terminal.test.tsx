import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Terminal from '@/components/Terminal';
import { bestScore, resolveCommand } from '@/components/terminal/commands';
import { ThemeProvider } from '@/context/ThemeProvider';
import { PROJECTS } from '@/data/projects';

vi.mock('@/hooks/useSoundEffects', () => ({
  playTerminalOpen: vi.fn(),
  playTerminalClose: vi.fn(),
  playKeyTick: vi.fn(),
  playSuccess: vi.fn(),
  playClick: vi.fn(),
  playError: vi.fn(),
}));

function open() {
  render(
    <ThemeProvider>
      <Terminal />
    </ThemeProvider>,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Open Terminal' }));
}

function send(value: string, label = 'Terminal input') {
  const input = screen.getByLabelText(label);
  fireEvent.change(input, { target: { value } });
  fireEvent.submit(input.closest('form')!);
}

beforeEach(() => window.localStorage.clear());
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('portfolio shell', () => {
  it('supports quick commands, live project data, completion and draft history', () => {
    open();
    const input = screen.getByLabelText('Terminal input');
    fireEvent.click(screen.getByRole('button', { name: 'projects' }));
    expect(
      screen.getByRole('link', { name: new RegExp(PROJECTS[0].title) }),
    ).toHaveAttribute('href', PROJECTS[0].liveUrl || PROJECTS[0].githubUrl);
    fireEvent.change(input, { target: { value: 'ski' } });
    fireEvent.keyDown(input, { key: 'Tab' });
    expect(input).toHaveValue('skills');
    fireEvent.keyDown(input, { key: 'ArrowUp' });
    expect(input).toHaveValue('projects');
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(input).toHaveValue('skills');
    send('clear');
    expect(screen.getByRole('log')).toBeEmptyDOMElement();
    send('who are you?');
    expect(screen.getByRole('log')).toHaveTextContent(
      'Pappuri Durga Vara Prasad',
    );
    send('ls -a');
    fireEvent.click(screen.getByRole('button', { name: 'cat .secret' }));
    expect(screen.getByRole('log')).toHaveTextContent('hidden file');
    send('exit');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('keeps Classic monochrome while allowing tints in other themes', () => {
    open();
    send('theme green');
    expect(screen.getByRole('dialog')).toHaveAttribute('data-ink', 'auto');
    expect(screen.getByRole('log')).toHaveTextContent('black and white only');
    send('theme comic');
    send('theme amber');
    expect(screen.getByRole('dialog')).toHaveAttribute('data-ink', 'amber');
    for (const [command, key] of [
      ['zen', 'junglee'],
      ['retro comic', 'comic'],
      ['halloween', 'halloween'],
      ['space', 'space'],
      ['classic', 'default'],
    ]) {
      send('theme ' + command);
      expect(document.documentElement.dataset.theme).toBe(key);
    }
    fireEvent.click(screen.getByLabelText('Wake the terminal mascot'));
    expect(screen.getByRole('log')).toHaveTextContent('Espresso compiled');
    send('theme amber');
    expect(screen.getByRole('dialog')).toHaveAttribute('data-ink', 'auto');
    expect(document.documentElement.dataset.theme).toBe('default');
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    expect(screen.queryByRole('dialog')).toBeNull();
    fireEvent.keyDown(window, { key: 'k', metaKey: true });
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('parses explicit commands before conversational shortcuts', () => {
    expect(resolveCommand('  play  SNAKE ')).toBe('trail');
    expect(resolveCommand('cat README.md')).toBe('about');
    expect(resolveCommand('echo my projects')).toBe('echo my projects');
    expect(resolveCommand('how can I hire the developer?')).toBe('contact');
  });
});

describe('terminal games', () => {
  it('validates the narrowing range and counts only valid guesses', async () => {
    open();
    vi.spyOn(Math, 'random').mockReturnValue(0.41);
    send('play guess');
    expect(await screen.findByLabelText('Your guess')).toHaveAttribute(
      'inputmode',
      'numeric',
    );
    send('90abc', 'Your guess');
    expect(screen.getByRole('status')).toHaveTextContent('0 guesses');
    send('90', 'Your guess');
    send('90', 'Your guess');
    expect(screen.getByRole('status')).toHaveTextContent('1 guess');
    send('13', 'Your guess');
    send('42', 'Your guess');
    expect(screen.getByRole('status')).toHaveTextContent('3 guesses');
    expect(bestScore('guess')).toBe(3);
    fireEvent.click(screen.getByText('Play again'));
    send('exit', 'Your guess');
    expect(screen.getByLabelText('Terminal input')).toBeInTheDocument();
  });

  it('starts timing with the first character and counts corrected mistakes', async () => {
    open();
    fireEvent.click(screen.getByText('Type Sprint'));
    const prompt = await screen.findByLabelText('Type the phrase');
    const phrase = 'small tools solve big problems';
    const clock = vi.spyOn(performance, 'now').mockReturnValue(1000);
    fireEvent.change(prompt, { target: { value: 'x' } });
    fireEvent.change(prompt, { target: { value: '' } });
    clock.mockReturnValue(13000);
    fireEvent.change(prompt, { target: { value: phrase } });
    expect(screen.getByRole('status')).toHaveTextContent(
      phrase.length + ' WPM · 97% accuracy',
    );
    expect(bestScore('typing')).toBe(phrase.length);
  });

  it('finishes the adventure by tap or command and returns with Escape', async () => {
    open();
    send('adventure');
    fireEvent.click(await screen.findByText('lab'));
    send('42', 'Your choice');
    expect(screen.getByRole('status')).toHaveTextContent(
      'original source code',
    );
    fireEvent.click(screen.getByText('Find another ending'));
    send('rooftop', 'Your choice');
    fireEvent.click(screen.getByText('joke'));
    expect(screen.getByRole('status')).toHaveTextContent('sunrise');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.getByLabelText('Terminal input')).toBeInTheDocument();
  });

  it('collects sparks, pauses on blur and releases game controls on exit', async () => {
    open();
    send('snake');
    const start = await screen.findByRole('button', { name: 'Start' });
    vi.useFakeTimers();
    fireEvent.click(start);
    act(() => vi.advanceTimersByTime(960));
    expect(screen.getByRole('status')).toHaveTextContent('1/12');
    fireEvent.blur(window);
    expect(screen.getByRole('status')).toHaveTextContent('Paused');
    fireEvent.click(screen.getByRole('button', { name: 'Move down' }));
    const grid = screen.getByRole('img');
    act(() => vi.advanceTimersByTime(240));
    const touches = [{ clientX: 50, clientY: 30 }];
    fireEvent.touchStart(grid, { touches, changedTouches: touches });
    fireEvent.touchEnd(grid, {
      changedTouches: [{ clientX: 10, clientY: 30 }],
    });
    act(() => vi.advanceTimersByTime(240));
    expect(
      grid.querySelector('rect[fill="var(--accent-ink)"]'),
    ).toHaveAttribute('x', '91');
    expect(
      within(screen.getByRole('dialog')).getByRole('button', { name: 'Pause' }),
    ).toBeEnabled();
    fireEvent.click(screen.getByLabelText('Back to terminal'));
    expect(fireEvent.keyDown(window, { key: 'ArrowUp' })).toBe(true);
    expect(bestScore('trail')).toBeGreaterThanOrEqual(1);
  });

  it('still plays when storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    expect(bestScore('guess', 2)).toBe(2);
  });
});
