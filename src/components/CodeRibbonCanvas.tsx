import React, { useEffect, useRef } from 'react';
import type { ThemeMode } from './ThemeAndMotionBar';

interface CodeRibbonCanvasProps {
  theme: ThemeMode;
  motionPaused: boolean;
}

const SNIPPETS = [
  'import React from "react";',
  'const session = await onnx.InferenceSession.create(model);',
  'supabase.from("gallery").select("*").order("created_at");',
  'new THREE.MeshPhysicalMaterial({ transmission: 0.95, ior: 1.45 });',
  'sanityClient.fetch(`*[_type == "blogPost"] | order(date desc)`);',
  'linear-gradient(45deg, oklab(74.7% 0.02 0.125), oklab(35.6% 0.124 0.021));',
  'const observer = new IntersectionObserver(decodeOnReveal);',
  'window.history.pushState({ view }, "", `/blog/${slug}`);',
];

const SCRAMBLE_GLYPHS = '*%#$=/10[]{}<>+@';

interface Cell {
  x: number;
  y: number;
  char: string;
}

export const CodeRibbonCanvas: React.FC<CodeRibbonCanvasProps> = ({
  theme,
  motionPaused,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef<ThemeMode>(theme);
  const motionPausedRef = useRef<boolean>(motionPaused);
  const syncLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    syncLoopRef.current?.();
  }, [theme]);

  useEffect(() => {
    motionPausedRef.current = motionPaused;
    syncLoopRef.current?.();
  }, [motionPaused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cells: Cell[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const cellW = 15;
    const cellH = 26;

    const rebuildGrid = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cells = [];
      const cols = Math.ceil(width / cellW);
      const rows = Math.ceil(height / cellH);
      for (let r = 0; r < rows; r++) {
        const line = SNIPPETS[r % SNIPPETS.length] + '   //   ' + SNIPPETS[(r + 3) % SNIPPETS.length] + '   ';
        const offset = (r * 7) % line.length;
        for (let c = 0; c < cols; c++) {
          const ch = line[(c + offset) % line.length];
          if (ch !== ' ') {
            cells.push({
              x: c * cellW + 8,
              y: r * cellH + 18,
              char: ch,
            });
          }
        }
      }
    };

    rebuildGrid();

    let simTime = 0;
    let lastTime = performance.now();
    let animId = 0;

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const ribbonHalfWidth = Math.max(95, Math.min(180, width * 0.14));
      const cursorRadius = 155;

      // Soft cursor highlight aura
      if (pointer.active) {
        const aura = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          4,
          pointer.x,
          pointer.y,
          cursorRadius
        );
        if (isDark) {
          aura.addColorStop(0, 'rgba(238, 191, 109, 0.16)');
          aura.addColorStop(0.5, 'rgba(110, 18, 45, 0.10)');
          aura.addColorStop(1, 'rgba(26, 26, 26, 0)');
        } else {
          aura.addColorStop(0, 'rgba(110, 18, 45, 0.12)');
          aura.addColorStop(0.55, 'rgba(214, 164, 67, 0.10)');
          aura.addColorStop(1, 'rgba(240, 240, 231, 0)');
        }
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, width, height);
      }

      ctx.font = '500 12px "SF Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
      ctx.textBaseline = 'middle';

      const tickBucket = Math.floor(t * 9);

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        // Undulating S-curve ribbon sweeping vertically across the screen
        const ribbonCenterX =
          width *
          (0.5 +
            0.24 * Math.sin(cell.y * 0.0042 + t * 0.55) +
            0.09 * Math.cos(cell.y * 0.0095 - t * 0.35));

        const distRibbon = Math.abs(cell.x - ribbonCenterX);
        const ribbonStrength = Math.max(0, 1 - distRibbon / ribbonHalfWidth);

        let pointerStrength = 0;
        if (pointer.active) {
          const dx = cell.x - pointer.x;
          const dy = cell.y - pointer.y;
          const distCursor = Math.hypot(dx, dy);
          pointerStrength = Math.max(0, 1 - distCursor / cursorRadius);
        }

        const glow = Math.min(1, Math.max(ribbonStrength, pointerStrength * 0.95));
        let glyph = cell.char;

        if (glow > 0.2 && !motionPausedRef.current) {
          const hash = (i * 31 + tickBucket * 17) % 19;
          if (hash < glow * 9) {
            glyph = SCRAMBLE_GLYPHS[(i + tickBucket) % SCRAMBLE_GLYPHS.length];
          }
        }

        if (glow <= 0.04) {
          ctx.fillStyle = isDark
            ? 'rgba(240, 240, 231, 0.085)'
            : 'rgba(26, 26, 26, 0.08)';
        } else {
          const progress = Math.min(1, Math.max(0, cell.y / Math.max(height, 1)));
          if (isDark) {
            const alpha = 0.16 + glow * 0.68;
            ctx.fillStyle =
              progress < 0.45
                ? `rgba(238, 191, 109, ${alpha.toFixed(3)})`
                : progress < 0.78
                ? `rgba(214, 164, 67, ${alpha.toFixed(3)})`
                : `rgba(240, 240, 231, ${alpha.toFixed(3)})`;
          } else {
            const alpha = 0.14 + glow * 0.58;
            ctx.fillStyle =
              progress < 0.5
                ? `rgba(110, 18, 45, ${alpha.toFixed(3)})`
                : `rgba(214, 164, 67, ${(alpha * 0.92).toFixed(3)})`;
          }
        }

        ctx.fillText(glyph, cell.x, cell.y);
      }
    };

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!motionPausedRef.current) {
        simTime += dt;
        drawFrame(simTime);
        animId = window.requestAnimationFrame(loop);
      } else {
        animId = 0;
      }
    };

    const syncLoop = () => {
      if (motionPausedRef.current) {
        if (animId) {
          window.cancelAnimationFrame(animId);
          animId = 0;
        }
        drawFrame(simTime);
      } else {
        drawFrame(simTime);
        if (!animId) {
          lastTime = performance.now();
          animId = window.requestAnimationFrame(loop);
        }
      }
    };

    syncLoopRef.current = syncLoop;
    syncLoop();

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      if (motionPausedRef.current) {
        drawFrame(simTime);
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      if (motionPausedRef.current) {
        drawFrame(simTime);
      }
    };

    const handleResize = () => {
      rebuildGrid();
      drawFrame(simTime);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('resize', handleResize);

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
      syncLoopRef.current = null;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 2 }}
    />
  );
};

export default CodeRibbonCanvas;
