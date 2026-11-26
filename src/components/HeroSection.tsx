import React from 'react';
import { motion } from 'framer-motion';
import FadeIn from './FadeIn';
import Magnet from './Magnet';
import ContactButton from './ContactButton';
import profileFallback from '../assets/profile.png';
import { HERO_LINKS, isTodoPlaceholderUrl } from '../config/socials';
import type { SanityHeroData } from '../sanityClient';

interface HeroSectionProps {
  heroData?: SanityHeroData | null;
  onContactClick?: () => void;
  onNavClick?: (sectionId: string) => void;
  onBlogClick?: () => void;
}

const DEFAULT_TITLE = "Hi, I'm Kiran";
const DEFAULT_DESCRIPTION = "Full-Stack Web Developer, AI & Data Science Builder & Visual Creator";

export const HeroSection: React.FC<HeroSectionProps> = ({ heroData, onContactClick, onNavClick, onBlogClick }) => {
  const rawTitle = heroData?.title;
  const title = !rawTitle || rawTitle === "Hi, i'm Kiran" ? DEFAULT_TITLE : rawTitle;
  const rawDescription = heroData?.description;
  const description =
    !rawDescription || rawDescription === "a web developer & AI Prompt Engineer and Content Creator | Photographer"
      ? DEFAULT_DESCRIPTION
      : rawDescription;
  const profileImage = heroData?.profileImageUrl || profileFallback;
  const galleryIsTodo = isTodoPlaceholderUrl(HERO_LINKS.kiranMomentsGallery);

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
    <section className="min-h-screen w-full flex flex-col justify-between relative overflow-x-hidden bg-transparent z-10">
      {/* 1. Navbar */}
      <FadeIn delay={0} y={-20} as="nav" className="w-full z-20">
        <div className="w-full flex justify-between items-center px-[clamp(14px,2vw,28px)] pt-16 md:pt-[72px]">
          <a
            href="#about"
            onClick={(e) => handleLinkClick(e, 'about')}
            className="text-[var(--text-primary)] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:text-[var(--accent)] transition-colors duration-200"
          >
            About
          </a>
          <a
            href="#skills"
            onClick={(e) => handleLinkClick(e, 'skills')}
            className="text-[var(--text-primary)] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:text-[var(--accent)] transition-colors duration-200"
          >
            Skills
          </a>
          <a
            href="#projects"
            onClick={(e) => handleLinkClick(e, 'projects')}
            className="text-[var(--text-primary)] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:text-[var(--accent)] transition-colors duration-200"
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="text-[var(--text-primary)] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:text-[var(--accent)] transition-colors duration-200"
          >
            Contact
          </a>
        </div>
      </FadeIn>

      {/* 2. Hero Heading (Middle layer, behind Portrait) */}
      <div className="flex-grow flex items-center justify-center relative w-full overflow-hidden select-none px-[clamp(14px,2vw,28px)]">
        <div className="w-full overflow-hidden">
          <FadeIn delay={0.15} y={40} className="w-full">
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[14vw] mt-6 sm:mt-4 md:-mt-5 select-none pointer-events-none">
              {title}
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* 3. Hero Portrait (Centered absolutely, in front of Heading) */}
      <FadeIn
        delay={0.6}
        y={30}
        className="absolute left-1/2 -translate-x-1/2 z-10 w-[260px] sm:w-[340px] md:w-[420px] lg:w-[500px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-none"
      >
        <Magnet
          padding={150}
          strength={3}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
          className="w-full"
        >
          <img
            src={profileImage}
            alt="Menni Kiran Kumar portrait"
            className="w-full h-auto object-cover select-none pointer-events-none"
            draggable="false"
          />
        </Magnet>
      </FadeIn>

      {/* 4. Bottom bar */}
      <div className="w-full px-[clamp(14px,2vw,28px)] pb-7 sm:pb-8 md:pb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 z-20">
        <FadeIn delay={0.35} y={20}>
          <p
            className="ios-glass-card px-5 py-3.5 text-[var(--text-primary)] font-medium uppercase tracking-wide leading-snug text-left max-w-[260px] sm:max-w-[320px] md:max-w-[380px]"
            style={{ fontSize: 'clamp(0.75rem, 1.25vw, 1.2rem)' }}
          >
            {description}
          </p>
        </FadeIn>

        <div className="flex flex-col items-start md:items-end gap-3 w-full md:w-auto">
          <FadeIn delay={0.5} y={20}>
            <ContactButton onClick={onContactClick} />
          </FadeIn>

          <FadeIn delay={0.6} y={20} className="flex flex-wrap gap-2.5 max-w-2xl md:justify-end">
            <motion.a
              href="#links"
              onClick={(e) => handleLinkClick(e, 'links')}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="ios-glass-pill px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-[11px] sm:text-xs uppercase tracking-widest font-semibold cursor-pointer select-none min-h-[44px] inline-flex items-center"
            >
              Links
            </motion.a>
            <motion.a
              href={HERO_LINKS.kiranMomentsGallery}
              target={galleryIsTodo ? undefined : '_blank'}
              rel={galleryIsTodo ? undefined : 'noopener noreferrer'}
              onClick={galleryIsTodo ? (e) => e.preventDefault() : undefined}
              aria-disabled={galleryIsTodo || undefined}
              title={galleryIsTodo ? 'TODO: Add dedicated Kiran Moments Gallery URL' : 'Open Kiran Moments Gallery'}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`ios-glass-pill px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-[11px] sm:text-xs uppercase tracking-widest font-semibold select-none min-h-[44px] inline-flex items-center ${
                galleryIsTodo ? 'opacity-80 cursor-not-allowed' : 'cursor-pointer'
              }`}
            >
              Kiran Moments Gallery
            </motion.a>
            <motion.a
              href={HERO_LINKS.btechMemories}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="ios-glass-pill px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-[11px] sm:text-xs uppercase tracking-widest font-semibold cursor-pointer select-none min-h-[44px] inline-flex items-center"
            >
              2022-26 Btech Memories
            </motion.a>
            <motion.button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                if (onBlogClick) onBlogClick();
              }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="ios-glass-pill px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-[11px] sm:text-xs uppercase tracking-widest font-semibold cursor-pointer select-none min-h-[44px] inline-flex items-center"
            >
              Blog
            </motion.button>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
