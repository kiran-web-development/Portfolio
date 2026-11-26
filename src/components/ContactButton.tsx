import React from 'react';

interface ContactButtonProps {
  onClick?: () => void;
  className?: string;
  label?: string;
}

export const ContactButton: React.FC<ContactButtonProps> = ({
  onClick,
  className = '',
  label = 'Contact Me',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`ios-cta rounded-full font-semibold uppercase tracking-widest transition-transform duration-200 hover:scale-105 active:scale-95 px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base cursor-pointer min-h-[44px] ${className}`}
    >
      {label}
    </button>
  );
};

export default ContactButton;
