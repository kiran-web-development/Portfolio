import React from 'react';
import { Sun, Moon, Pause, Play } from 'lucide-react';

export type ThemeMode = 'light' | 'dark';

interface ThemeAndMotionBarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  motionPaused: boolean;
  onToggleMotion: () => void;
}

export const ThemeAndMotionBar: React.FC<ThemeAndMotionBarProps> = ({
  theme,
  onToggleTheme,
  motionPaused,
  onToggleMotion,
}) => {
  const isDark = theme === 'dark';

  return (
    <div
      data-no-scramble="true"
      className="fixed top-3 right-[clamp(14px,2vw,28px)] z-50 flex items-center gap-2 select-none"
    >
      <button
        type="button"
        onClick={onToggleMotion}
        aria-pressed={motionPaused}
        aria-label={motionPaused ? 'Resume motion animations' : 'Pause motion animations'}
        className="ios-glass-pill flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold tracking-wide cursor-pointer"
      >
        {motionPaused ? (
          <>
            <Play size={12} aria-hidden="true" className="fill-current" />
            <span>Resume motion</span>
          </>
        ) : (
          <>
            <Pause size={12} aria-hidden="true" />
            <span>Pause motion</span>
          </>
        )}
      </button>

      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label={`Color theme switch, currently ${isDark ? 'Dark' : 'Light'} mode`}
        onClick={onToggleTheme}
        className="ios-glass-pill flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold tracking-wide cursor-pointer"
      >
        {isDark ? (
          <>
            <Moon size={14} aria-hidden="true" className="text-[var(--palette-champagne)]" />
            <span>Dark</span>
          </>
        ) : (
          <>
            <Sun size={14} aria-hidden="true" className="text-[var(--palette-burgundy)]" />
            <span>Light</span>
          </>
        )}
      </button>
    </div>
  );
};

export default ThemeAndMotionBar;
