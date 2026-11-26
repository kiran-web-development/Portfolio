import React from 'react';

interface LiveProjectButtonProps {
  onClick?: () => void;
  className?: string;
  label?: string;
}

export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  onClick,
  className = '',
  label = 'Live Project',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`ios-glass-pill rounded-full font-medium uppercase tracking-widest transition-colors duration-200 active:scale-95 px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base cursor-pointer min-h-[44px] ${className}`}
    >
      {label}
    </button>
  );
};

export default LiveProjectButton;
