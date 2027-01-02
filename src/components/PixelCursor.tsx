import { useEffect, useRef } from 'react';

interface Pixel {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  glow?: boolean;
}

/**
 * PixelCursor
 * Full-screen canvas layer. On mouse move, spawns tiny pixel squares
 * that drift + fall under gravity, then fade out.
 *
 * Theme-aware:
 * - Junglee: Emerald leaves, vibrant spring green, golden firefly sparks
 * - Halloween: Pumpkin orange, glowing ember sparks, charcoal soot
 * - Comic: Mustard gold, crisp white/grey, comic ink
 * - Classic: Deep monochrome brutalist pixels
 *
 * Disabled on touch devices and when prefers-reduced-motion is set.
 */
interface PixelCursorProps {
  isWhite?: boolean;
}

const PixelCursor = ({ isWhite = false }: PixelCursorProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useRef({ x: -999, y: -999 });

  useEffect(() => {
    // Skip on touch / reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(hover: none)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    window.addEventListener('resize', setSize);

    const pixels: Pixel[] = [];
    let mouseX = -999;
    let mouseY = -999;
    let lastSpawnX = -999;
    let lastSpawnY = -999;
    let animId: number;

    const SPAWN_DISTANCE = 6; // spawn every N px of movement
    const SPAWN_COUNT = 3; // pixels per spawn burst

    const spawnPixels = (x: number, y: number) => {
      const themeAttr = document.documentElement.getAttribute('data-theme');
      const isComic = themeAttr === 'comic';
      const isHalloween = themeAttr === 'halloween';
      const isJunglee = themeAttr === 'junglee';
      const isSpace = themeAttr === 'space';

      for (let i = 0; i < SPAWN_COUNT; i++) {
        const size = Math.random() * 5 + 3; // 3–8px
        let color = '';
        let glow = false;

        if (isWhite) {
          const val = 255 - Math.floor(Math.random() * 50);
          color = `rgb(${val},${val},${val})`;
        } else if (isSpace) {
          // Strictly monochrome crisp starlight dust
          const rand = Math.random();
          if (rand < 0.6) {
            color = '#FFFFFF';
          } else if (rand < 0.9) {
            color = '#D4D4D8';
          } else {
            color = '#71717A';
          }
          glow = false;
        } else if (isJunglee) {
          // Zen Botanical: Zen olive, botanical sage, bamboo sand, sumi ink
          const rand = Math.random();
          if (rand < 0.45) {
            color = '#4B5842'; // Zen Olive
            glow = true;
          } else if (rand < 0.75) {
            color = '#8A9A86'; // Botanical Sage
            glow = true;
          } else if (rand < 0.9) {
            color = '#C2B8A3'; // Bamboo Sand
            glow = false;
          } else {
            color = '#1A1A1A'; // Sumi Ink
            glow = false;
          }
        } else if (isHalloween) {
          // Halloween: Deep black/charcoal majority balanced with pumpkin orange accents
          const rand = Math.random();
          if (rand < 0.45) {
            color = '#0B0B0B'; // Deep Pitch Black
            glow = false;
          } else if (rand < 0.65) {
            color = '#242424'; // Charcoal Soot
            glow = false;
          } else if (rand < 0.88) {
            color = '#FF7518'; // Pumpkin Orange accent
            glow = true;
          } else {
            color = '#CC5500'; // Muted Burnt Ember
            glow = false;
          }
        } else if (isComic) {
          const comicPalette = [
            '#D9B45B',
            '#FFFFFF',
            '#D9D9D9',
            '#888888',
            '#171717',
          ];
          color = comicPalette[Math.floor(Math.random() * comicPalette.length)];
        } else {
          const shade = Math.floor(Math.random() * 80);
          color = `rgb(${shade},${shade},${shade})`;
        }

        pixels.push({
          x: x + (Math.random() - 0.5) * 12,
          y: y + (Math.random() - 0.5) * 12,
          size,
          vx: (Math.random() - 0.5) * 1.8,
          vy: Math.random() * -1.2 - 0.4, // initial upward kick
          alpha: 0.85 + Math.random() * 0.15,
          decay: 0.012 + Math.random() * 0.018,
          color,
          glow,
        });
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      mousePos.current = { x: mouseX, y: mouseY };

      const dx = mouseX - lastSpawnX;
      const dy = mouseY - lastSpawnY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > SPAWN_DISTANCE) {
        spawnPixels(mouseX, mouseY);
        lastSpawnX = mouseX;
        lastSpawnY = mouseY;
      }
    };

    window.addEventListener('mousemove', onMouseMove);

    const GRAVITY = 0.08;
    const MAX_PIXELS = 300;

    const draw = () => {
      animId = requestAnimationFrame(draw);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (pixels.length > MAX_PIXELS) {
        pixels.splice(0, pixels.length - MAX_PIXELS);
      }

      for (let i = pixels.length - 1; i >= 0; i--) {
        const p = pixels[i];

        p.vy += GRAVITY;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          pixels.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.alpha;
        if (p.glow) {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 5;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }

      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      // Draw custom white cursor dot when on loading screen
      if (isWhite && mousePos.current.x > 0) {
        const { x, y } = mousePos.current;
        ctx.globalAlpha = 0.6;
        ctx.strokeStyle = 'rgba(255,255,255,0.8)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.stroke();

        ctx.globalAlpha = 1;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', setSize);
    };
  }, [isWhite]);

  // Hide default cursor site-wide when on loading screen
  useEffect(() => {
    if (isWhite) {
      document.body.style.cursor = 'none';
    } else {
      document.body.style.cursor = '';
    }
    return () => {
      document.body.style.cursor = '';
    };
  }, [isWhite]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pixel-cursor-canvas"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10001,
        pointerEvents: 'none',
      }}
    />
  );
};

export default PixelCursor;
