import React from 'react';
import { FileDown, Linkedin, Instagram, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import { SOCIAL_LINKS } from '../config/socials';

interface MarqueeSectionProps {
  resumeFileUrl?: string;
}

export const MarqueeSection: React.FC<MarqueeSectionProps> = ({ resumeFileUrl }) => {
  return (
    <section
      id="links"
      className="bg-transparent w-full pt-16 sm:pt-20 md:pt-24 pb-16 overflow-hidden border-t border-[var(--divider)] relative z-10"
    >
      <div className="flex flex-col gap-12 w-full">
        {/* Social & Resume Links Hub */}
        <div className="w-full px-[clamp(14px,2vw,28px)] flex flex-col items-center">
          <div className="text-center mb-12">
            <h2 className="text-[var(--text-muted)] font-semibold uppercase tracking-widest text-xs sm:text-sm mb-3">
              Connect &amp; Resources
            </h2>
            <p className="text-[var(--text-primary)] text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
              Access My Profiles &amp; Materials
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {/* Resume Button */}
            <motion.a
              href={resumeFileUrl || '/Menni Kiran Kumar Resume.pdf'}
              download="Menni_Kiran_Kumar_Resume.pdf"
              whileHover={{ y: -6, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="ios-glass-card relative group overflow-hidden p-6 flex flex-col justify-between h-48 cursor-pointer"
            >
              <span className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />

              <div className="flex justify-between items-start">
                <div className="p-3 bg-[var(--accent-soft)] rounded-xl transition-colors duration-300">
                  <FileDown className="text-[var(--accent)] group-hover:scale-110 transition-transform duration-300" size={24} />
                </div>
                <span className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] font-semibold">
                  PDF DOC
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                  Download Resume
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1 font-normal leading-relaxed">
                  Get a copy of my curriculum vitae detailing my experience &amp; skills.
                </p>
              </div>
            </motion.a>

            {/* LinkedIn Button */}
            <motion.a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -6, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="ios-glass-card relative group overflow-hidden p-6 flex flex-col justify-between h-48 cursor-pointer"
            >
              <span className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#0077B5] to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />

              <div className="flex justify-between items-start">
                <div className="p-3 bg-[var(--accent-soft)] group-hover:bg-[#0077B5]/15 rounded-xl transition-colors duration-300">
                  <Linkedin className="text-[var(--text-primary)] group-hover:text-[#0077B5] group-hover:scale-110 transition-all duration-300" size={24} />
                </div>
                <span className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] group-hover:text-[#0077B5] font-semibold transition-colors">
                  PROFESSIONAL
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[#0077B5] transition-colors">
                  LinkedIn Profile
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1 font-normal leading-relaxed">
                  Connect with me professionally, view recommendations &amp; updates.
                </p>
              </div>
            </motion.a>

            {/* Instagram Tech Button */}
            <motion.a
              href={SOCIAL_LINKS.instagramTech.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -6, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="ios-glass-card relative group overflow-hidden p-6 flex flex-col justify-between h-48 cursor-pointer"
            >
              <span className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#e6683c] to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />

              <div className="flex justify-between items-start">
                <div className="p-3 bg-[var(--accent-soft)] group-hover:bg-[#e6683c]/15 rounded-xl transition-colors duration-300">
                  <Instagram className="text-[var(--text-primary)] group-hover:text-[#e6683c] group-hover:scale-110 transition-all duration-300" size={24} />
                </div>
                <span className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] group-hover:text-[#e6683c] font-semibold transition-colors">
                  TECH · {SOCIAL_LINKS.instagramTech.handle}
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[#e6683c] transition-colors">
                  Instagram Tech
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1 font-normal leading-relaxed">
                  Follow tech tips, creative design &amp; behind-the-scenes builds ({SOCIAL_LINKS.instagramTech.handle}).
                </p>
              </div>
            </motion.a>

            {/* GitHub Tech Button */}
            <motion.a
              href={SOCIAL_LINKS.githubTech.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -6, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="ios-glass-card relative group overflow-hidden p-6 flex flex-col justify-between h-48 cursor-pointer"
            >
              <span className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />

              <div className="flex justify-between items-start">
                <div className="p-3 bg-[var(--accent-soft)] rounded-xl transition-colors duration-300">
                  <Github className="text-[var(--text-primary)] group-hover:text-[var(--accent)] group-hover:scale-110 transition-all duration-300" size={24} />
                </div>
                <span className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] group-hover:text-[var(--accent)] font-semibold transition-colors">
                  TECH · {SOCIAL_LINKS.githubTech.handle}
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                  GitHub Tech
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1 font-normal leading-relaxed">
                  Explore open-source projects &amp; repositories ({SOCIAL_LINKS.githubTech.handle}).
                </p>
              </div>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarqueeSection;
