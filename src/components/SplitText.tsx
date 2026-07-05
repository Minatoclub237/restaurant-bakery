import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface SplitTextProps {
  text: string;
  className?: string;
  charClassName?: string;
  type?: 'chars' | 'words';
  delay?: number;
  duration?: number;
  stagger?: number;
  ease?: string;
  autoStart?: boolean;
  onComplete?: () => void;
  scrollTriggerSelector?: string;
}

export const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = '',
  charClassName = 'split-char inline-block font-accent',
  type = 'chars',
  delay = 0,
  duration = 0.8,
  stagger = 0.03, // 30ms
  ease = 'power3.out',
  autoStart = true,
  onComplete,
  scrollTriggerSelector,
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!autoStart || !containerRef.current) return;

    const items = containerRef.current.querySelectorAll('.split-item');
    if (items.length === 0) return;

    // Set initial hidden state
    gsap.set(items, {
      opacity: 0,
      y: 40,
    });

    let tween: gsap.core.Tween | null = null;

    if (scrollTriggerSelector) {
      // If scroll triggered
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger);
        tween = gsap.to(items, {
          opacity: 1,
          y: 0,
          duration: duration,
          stagger: stagger,
          ease: ease,
          delay: delay,
          onComplete: onComplete,
          scrollTrigger: {
            trigger: scrollTriggerSelector,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }) as any;
      });
    } else {
      // Immediate
      tween = gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: duration,
        stagger: stagger,
        ease: ease,
        delay: delay,
        onComplete: onComplete,
      });
    }

    return () => {
      if (tween) {
        tween.kill();
      }
    };
  }, [text, autoStart, delay, duration, stagger, ease, scrollTriggerSelector]);

  if (type === 'words') {
    const words = text.split(' ');
    return (
      <span ref={containerRef} className={`inline-block ${className}`}>
        {words.map((word, i) => (
          <span key={i} className="inline-block whitespace-nowrap mr-[0.25em]">
            <span className={`split-item inline-block ${charClassName}`}>{word}</span>
          </span>
        ))}
      </span>
    );
  }

  // Split into characters, but group by words to prevent word-splitting across line wraps
  const words = text.split(' ');
  let globalCharIndex = 0;

  return (
    <span ref={containerRef} className={`inline-block ${className}`}>
      {words.map((word, wordIdx) => {
        const chars = word.split('');
        return (
          <span key={wordIdx} className="inline-block whitespace-nowrap">
            {chars.map((char, charIdx) => {
              const index = globalCharIndex++;
              return (
                <span
                  key={index}
                  className={`split-item inline-block ${charClassName}`}
                  style={{ display: 'inline-block' }}
                >
                  {char}
                </span>
              );
            })}
            {wordIdx < words.length - 1 && (
              <span className="inline-block">&nbsp;</span>
            )}
          </span>
        );
      })}
    </span>
  );
};
