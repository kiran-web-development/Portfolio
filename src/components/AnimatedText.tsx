import React, { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

interface CharacterProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const Character: React.FC<CharacterProps> = ({ char, progress, range }) => {
  const opacity = useTransform(progress, range, [0.22, 1]);

  return (
    <motion.span
      aria-hidden="true"
      style={{ opacity }}
      className="inline-block"
    >
      {char}
    </motion.span>
  );
};

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = '' }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const totalChars = Math.max(text.length, 1);

  const wordTokens = useMemo(() => {
    const words = text.split(' ');
    const result: Array<{ word: string; startIndex: number }> = [];
    let cursor = 0;
    for (const word of words) {
      result.push({ word, startIndex: cursor });
      cursor += word.length + 1;
    }
    return result;
  }, [text]);

  return (
    <p ref={containerRef} className={className}>
      {/* Single clean copy for screen readers and search crawlers */}
      <span className="sr-only">{text}</span>

      {/* Visual character-reveal layer hidden from assistive tech to avoid doubled DOM text */}
      <span
        aria-hidden="true"
        data-no-scramble="true"
        className="flex flex-wrap justify-center gap-x-[0.28em]"
      >
        {wordTokens.map(({ word, startIndex }, wordIdx) => {
          if (shouldReduceMotion) {
            return (
              <span key={wordIdx} aria-hidden="true" className="inline-block">
                {word}
              </span>
            );
          }

          return (
            <span key={wordIdx} aria-hidden="true" className="inline-flex whitespace-nowrap">
              {word.split('').map((char, idx) => {
                const absIndex = startIndex + idx;
                const start = (absIndex / totalChars) * 0.8;
                const end = start + 0.2;
                return (
                  <Character
                    key={idx}
                    char={char}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                );
              })}
            </span>
          );
        })}
      </span>
    </p>
  );
};

export default AnimatedText;
