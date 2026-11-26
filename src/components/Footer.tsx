import React from 'react';
import { Instagram, Github, Linkedin, MessageCircle } from 'lucide-react';
import { SOCIAL_LINKS } from '../config/socials';

interface FooterProps {
  onNavClick?: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavClick }) => {
  const handleLinkClick = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    if (onNavClick) {
      onNavClick(target);
    } else {
      const element = document.getElementById(target);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="w-full">
      {/* Divider line for Footer */}
      <div className="w-full h-[1px] bg-[var(--divider)] my-8" />

      <footer className="w-full flex flex-col sm:flex-row justify-between items-center gap-6 pb-6 select-none text-[var(--text-primary)]">
        {/* Logo & Socials Stack */}
        <div className="flex flex-col items-center sm:items-start gap-3">
          <a
            href={SOCIAL_LINKS.githubTech.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-primary)] text-xl font-bold uppercase tracking-wider hover:text-[var(--accent)] transition-colors"
          >
            kiran
          </a>
          {/* Social Links (Tech vs. Personal reconciled cleanly) */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <a
              href={SOCIAL_LINKS.githubTech.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-200 inline-flex items-center gap-1 text-xs font-medium"
              aria-label={SOCIAL_LINKS.githubTech.label}
              title={SOCIAL_LINKS.githubTech.label}
            >
              <Github size={16} aria-hidden="true" />
              <span>Tech</span>
            </a>
            <a
              href={SOCIAL_LINKS.githubPersonal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-200 inline-flex items-center gap-1 text-xs font-medium"
              aria-label={SOCIAL_LINKS.githubPersonal.label}
              title={SOCIAL_LINKS.githubPersonal.label}
            >
              <Github size={16} aria-hidden="true" />
              <span>Personal</span>
            </a>
            <a
              href={SOCIAL_LINKS.instagramTech.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-200 inline-flex items-center gap-1 text-xs font-medium"
              aria-label={SOCIAL_LINKS.instagramTech.label}
              title={SOCIAL_LINKS.instagramTech.label}
            >
              <Instagram size={16} aria-hidden="true" />
              <span>Tech</span>
            </a>
            <a
              href={SOCIAL_LINKS.instagramPersonal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-200 inline-flex items-center gap-1 text-xs font-medium"
              aria-label={SOCIAL_LINKS.instagramPersonal.label}
              title={SOCIAL_LINKS.instagramPersonal.label}
            >
              <Instagram size={16} aria-hidden="true" />
              <span>Personal</span>
            </a>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[#25D366] transition-colors duration-200"
              aria-label="WhatsApp Channel"
              title="WhatsApp"
            >
              <MessageCircle size={18} aria-hidden="true" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[#0077B5] transition-colors duration-200"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
          <a
            href="#about"
            onClick={(e) => handleLinkClick(e, 'about')}
            className="text-[var(--text-secondary)] hover:text-[var(--accent)] text-sm uppercase tracking-widest font-medium transition-colors"
          >
            About
          </a>
          <a
            href="#skills"
            onClick={(e) => handleLinkClick(e, 'skills')}
            className="text-[var(--text-secondary)] hover:text-[var(--accent)] text-sm uppercase tracking-widest font-medium transition-colors"
          >
            Skills
          </a>
          <a
            href="#projects"
            onClick={(e) => handleLinkClick(e, 'projects')}
            className="text-[var(--text-secondary)] hover:text-[var(--accent)] text-sm uppercase tracking-widest font-medium transition-colors"
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="text-[var(--text-secondary)] hover:text-[var(--accent)] text-sm uppercase tracking-widest font-medium transition-colors"
          >
            Contact
          </a>
        </div>

        {/* Copyright Deck */}
        <div className="text-sm text-[var(--text-muted)] font-normal text-center sm:text-right">
          with love{' '}
          <a
            href={SOCIAL_LINKS.githubTech.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-primary)] font-semibold underline hover:text-[var(--accent)] transition-colors"
          >
            kiran
          </a>{' '}
          &copy; 2026 All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Footer;
