import { useEffect } from 'react';

/**
 * Keep text content intact for search engines, screen readers and copy/paste.
 * The visual reveal is handled by the existing FadeIn/Framer Motion components.
 */
export function usePageTextScramble(_viewKey: string, _motionPaused: boolean) {
  useEffect(() => {
    // Intentionally no DOM text mutation. The previous character-scramble effect
    // rewrote real text nodes and could expose gibberish to crawlers and assistive tech.
  }, []);
}
