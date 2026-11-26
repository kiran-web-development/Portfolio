import { useEffect } from 'react';

const SCRAMBLE_GLYPHS = '=%0*#+/[1>]<}|$@{#+/[1>]<kjbijsiu;kkksjdfabibnxbmznlaegiuht0-WakandaAlphabetPassageEkuseniilan*#+/[1>]<}|$@{#+/[1>]<kjbijsiu;kkgaliphumaphezukweentabazaseWakandaAbantubavukabav*#+/[1>]<}|$@{#+/[1>]<kjbijsiu;kkuliifestilebalungise*#+/[1>]<}|$@{#+/[1>]<kjbijsiu;kkleleusukuolutshaEzidolophininasezilaliniiintsaphoziyabulisana*#+/[1>]<}|$@{#+/[1>]<kjbijsiu;kkabantwanabayaesikolweniazebantuabadalabayeemsebenzini*#+/[1>]<}|$@{#+/[1>]<kjbijsiu;kkOotitshalaafundisaul*#+/[1>]<}|$@{#+/[1>]<kjbijsithethbaumanyyamkelobonke.WakandaalphabetsymbolsprovidedbydCode';
const LEAF_SELECTOR = 'h1, h2, h3, h4, p, a, button, span, th, td, label, li';

interface ActiveJob {
  node: Text;
  cleanText: string;
  lastWritten: string;
  rafId: number;
}

function getSingleTextNode(el: HTMLElement): Text | null {
  if (el.children.length > 0) return null;
  if (el.closest('[data-no-scramble="true"], [aria-hidden="true"], [aria-live], [role="switch"], .sr-only, .animate-spin, svg, input, textarea, select, option')) {
    return null;
  }
  const textNode = Array.from(el.childNodes).find(
    (n): n is Text => n.nodeType === Node.TEXT_NODE && (n.nodeValue?.trim().length ?? 0) > 0
  );
  return textNode ?? null;
}

/**
 * Full-page Ponytail-style left-to-right text decode reveal using IntersectionObserver
 * and requestAnimationFrame. Mutates only existing Text node values so React DOM
 * reconciliation and event handlers stay intact.
 */
export function usePageTextScramble(viewKey: string, motionPaused: boolean) {
  useEffect(() => {
    const root = document.getElementById('app-shell');
    if (!root) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (motionPaused || prefersReduced) {
      return;
    }

    const revealed = new WeakSet<HTMLElement>();
    const jobs = new Set<ActiveJob>();

    const startScramble = (el: HTMLElement) => {
      if (revealed.has(el)) return;
      const textNode = getSingleTextNode(el);
      if (!textNode) return;

      const cleanText = textNode.nodeValue ?? '';
      if (!cleanText.trim()) return;

      revealed.add(el);

      // Preserve clean accessible label on interactive controls
      if ((el.tagName === 'A' || el.tagName === 'BUTTON') && !el.hasAttribute('aria-label')) {
        el.setAttribute('aria-label', cleanText.trim());
      }

      const len = cleanText.length;
      const duration = Math.min(680, Math.max(320, len * 16));
      const startTime = performance.now();

      const job: ActiveJob = {
        node: textNode,
        cleanText,
        lastWritten: cleanText,
        rafId: 0,
      };
      jobs.add(job);

      const step = (now: number) => {
        if (!job.node.isConnected) {
          jobs.delete(job);
          return;
        }
        // If React updated the text content independently, abort scramble and honor React's text
        if (job.node.nodeValue !== job.lastWritten && job.node.nodeValue !== job.cleanText) {
          jobs.delete(job);
          return;
        }

        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const lockedCount = Math.floor(progress * len);

        if (progress >= 1) {
          job.node.nodeValue = job.cleanText;
          job.lastWritten = job.cleanText;
          jobs.delete(job);
          return;
        }

        let next = '';
        for (let i = 0; i < len; i++) {
          const ch = job.cleanText[i];
          if (i < lockedCount || /\s/.test(ch)) {
            next += ch;
          } else {
            const glyphIdx = (i * 7 + Math.floor(elapsed / 32)) % SCRAMBLE_GLYPHS.length;
            next += SCRAMBLE_GLYPHS[glyphIdx];
          }
        }
        job.node.nodeValue = next;
        job.lastWritten = next;
        job.rafId = window.requestAnimationFrame(step);
      };

      job.rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            startScramble(el);
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.05 }
    );

    const observeAll = () => {
      const candidates = root.querySelectorAll<HTMLElement>(LEAF_SELECTOR);
      candidates.forEach((el) => {
        if (!revealed.has(el) && getSingleTextNode(el)) {
          observer.observe(el);
        }
      });
    };

    observeAll();

    // Also pick up dynamically rendered nodes (e.g. Sanity fetch results or modals)
    const mutationObserver = new MutationObserver(() => {
      observeAll();
    });
    mutationObserver.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      jobs.forEach((job) => {
        window.cancelAnimationFrame(job.rafId);
        if (job.node.isConnected && job.node.nodeValue === job.lastWritten) {
          job.node.nodeValue = job.cleanText;
        }
      });
      jobs.clear();
    };
  }, [viewKey, motionPaused]);
}
