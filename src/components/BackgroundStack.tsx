import React from 'react';
import ThreeGlassBackground from './ThreeGlassBackground';
import CodeRibbonCanvas from './CodeRibbonCanvas';
import type { ThemeMode } from './ThemeAndMotionBar';

interface BackgroundStackProps {
  theme: ThemeMode;
  motionPaused: boolean;
}

export const BackgroundStack: React.FC<BackgroundStackProps> = ({
  theme,
  motionPaused,
}) => {
  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* z-index: 0 — 45deg OKLab Gradient & Drifting Orbs */}
      <div className="bg-gradient-layer fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-orb bg-orb-3" />
      </div>

      {/* z-index: 1 — Three.js 3D Glass Transmission Canvas */}
      <ThreeGlassBackground theme={theme} motionPaused={motionPaused} />

      {/* z-index: 2 — Ponytail-style Monospace Code-Ribbon Canvas */}
      <CodeRibbonCanvas theme={theme} motionPaused={motionPaused} />
    </div>
  );
};

export default BackgroundStack;
