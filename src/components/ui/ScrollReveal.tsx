import { useRef, ReactNode } from 'react';
import { useGSAPContext } from '@/hooks/useGSAPContext';
import { gsap } from '@/lib/gsap';
import { useJunglee } from '@/context/ThemeContext';

interface ScrollRevealProps {
  children: ReactNode;
  animation?:
    | 'fade-up'
    | 'fade-in'
    | 'scale-up'
    | 'mask-up'
    | 'stagger-fade-up';
  duration?: number;
  delay?: number;
  stagger?: number;
  className?: string;
  triggerOffset?: string;
}

export const ScrollReveal = ({
  children,
  animation = 'fade-up',
  duration = 0.8,
  delay = 0,
  stagger = 0.1,
  className = '',
  triggerOffset = 'top 85%',
}: ScrollRevealProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isJunglee } = useJunglee();

  useGSAPContext(
    () => {
      const el = containerRef.current;
      if (!el) return;

      // ── Zen Botanical overrides ─────────────────────────────────────────────
      // Shorter travel, longer & gentler easing — no bouncy overshoot.
      // Cubic: custom ease [0.25, 0.46, 0.45, 0.94] ≈ a soft "ease-out" sine.
      const zenEase = 'power1.out';
      const zenDuration = duration * 1.35; // ~8% longer breathing room
      const zenYTravel = 22; // vs 50 — subtle lift not a jump
      const zenStagger = stagger * 1.4; // slightly more time between items

      if (animation === 'fade-up') {
        gsap.fromTo(
          el,
          { opacity: 0, y: isJunglee ? zenYTravel : 50 },
          {
            opacity: 1,
            y: 0,
            duration: isJunglee ? zenDuration : duration,
            delay,
            ease: isJunglee ? zenEase : 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: el,
              start: triggerOffset,
              once: true,
            },
          },
        );
      } else if (animation === 'fade-in') {
        gsap.fromTo(
          el,
          { opacity: 0 },
          {
            opacity: 1,
            duration: isJunglee ? zenDuration : duration,
            delay,
            ease: isJunglee ? zenEase : 'power2.out',
            force3D: true,
            scrollTrigger: {
              trigger: el,
              start: triggerOffset,
              once: true,
            },
          },
        );
      } else if (animation === 'scale-up') {
        // Zen: no overshoot — calm rise with just a hint of scale
        gsap.fromTo(
          el,
          { opacity: 0, scale: isJunglee ? 0.97 : 0.9, y: isJunglee ? 16 : 30 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: isJunglee ? zenDuration : duration,
            delay,
            ease: isJunglee ? 'power2.out' : 'back.out(1.5)',
            force3D: true,
            scrollTrigger: {
              trigger: el,
              start: triggerOffset,
              once: true,
            },
          },
        );
      } else if (animation === 'mask-up') {
        const child = el.firstElementChild;
        if (child) {
          gsap.fromTo(
            child,
            { y: '100%' },
            {
              y: '0%',
              // Zen: slightly slower mask-up — the title emerges like ink on paper
              duration: isJunglee ? 1.5 : 1.2,
              delay,
              ease: isJunglee ? 'power2.out' : 'expo.out',
              force3D: true,
              scrollTrigger: {
                trigger: el,
                start: triggerOffset,
                once: true,
              },
            },
          );
        }
      } else if (animation === 'stagger-fade-up') {
        const childrenElements = el.children;
        gsap.fromTo(
          childrenElements,
          { opacity: 0, y: isJunglee ? zenYTravel : 40 },
          {
            opacity: 1,
            y: 0,
            duration: isJunglee ? zenDuration : duration,
            delay,
            stagger: isJunglee ? zenStagger : stagger,
            ease: isJunglee ? zenEase : 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: el,
              start: triggerOffset,
              once: true,
            },
          },
        );
      }
    },
    containerRef,
    [animation, isJunglee],
  );

  if (animation === 'mask-up') {
    return (
      <div ref={containerRef} className={`overflow-hidden ${className}`}>
        <div className="inline-block">{children}</div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
};
