import React, { useState } from 'react';
import { Mail, Instagram, Github, Linkedin, MessageCircle, Send } from 'lucide-react';
import FadeIn from './FadeIn';
import Footer from './Footer';
import { SOCIAL_LINKS } from '../config/socials';

interface ContactSectionProps {
  onNavClick?: (sectionId: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onNavClick }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'opened'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Website enquiry from ${formData.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );
    // This opens the visitor's configured email app. It does not claim the email was sent.
    window.location.href = `mailto:${SOCIAL_LINKS.email}?subject=${subject}&body=${body}`;
    setStatus('opened');
  };

  return (
    <section
      id="contact"
      className="bg-transparent text-[var(--text-primary)] px-[clamp(14px,2vw,28px)] pt-20 pb-10 relative z-20 border-t border-[var(--divider)]"
    >
      <div className="w-full flex flex-col">
        {/* Section Heading */}
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading font-black uppercase text-center text-[3rem] sm:text-[10vw] md:text-[130px] leading-none mb-16 select-none pointer-events-none">
            Get In Touch
          </h2>
        </FadeIn>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 mb-20">
          {/* Left Side: Info & Socials */}
          <FadeIn delay={0.15} y={30} className="flex flex-col justify-between gap-10">
            <div className="flex flex-col gap-6">
              <h3 className="text-xl sm:text-2xl font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Let&apos;s Connect
              </h3>
              <p className="text-[var(--text-secondary)] font-normal leading-relaxed max-w-md">
                Have a project in mind, want to discuss software development opportunities, or just say hello? Feel free to reach out!
              </p>

              {/* Direct Info */}
              <div className="flex flex-col gap-4 mt-4">
                <a
                  href={`mailto:${SOCIAL_LINKS.email}`}
                  className="flex items-center gap-3 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors duration-200 w-fit"
                >
                  <Mail size={20} className="text-[var(--accent)]" aria-hidden="true" />
                  <span>{SOCIAL_LINKS.email}</span>
                </a>
              </div>
            </div>

            {/* Social Media Link Array */}
            <div className="flex flex-col gap-4">
              <h4 className="text-sm uppercase tracking-widest text-[var(--text-muted)] font-semibold">
                Follow Me
              </h4>
              <div className="flex flex-wrap gap-3">
                <a
                  href={SOCIAL_LINKS.githubTech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ios-glass-pill px-4 py-2.5 rounded-full inline-flex items-center gap-2 text-xs font-semibold min-h-[44px]"
                  aria-label={SOCIAL_LINKS.githubTech.label}
                >
                  <Github size={16} aria-hidden="true" />
                  <span>GitHub · {SOCIAL_LINKS.githubTech.shortLabel}</span>
                </a>

                <a
                  href={SOCIAL_LINKS.githubPersonal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ios-glass-pill px-4 py-2.5 rounded-full inline-flex items-center gap-2 text-xs font-semibold min-h-[44px]"
                  aria-label={SOCIAL_LINKS.githubPersonal.label}
                >
                  <Github size={16} aria-hidden="true" />
                  <span>GitHub · {SOCIAL_LINKS.githubPersonal.shortLabel}</span>
                </a>

                <a
                  href={SOCIAL_LINKS.instagramTech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ios-glass-pill px-4 py-2.5 rounded-full inline-flex items-center gap-2 text-xs font-semibold min-h-[44px]"
                  aria-label={SOCIAL_LINKS.instagramTech.label}
                >
                  <Instagram size={16} aria-hidden="true" />
                  <span>IG · {SOCIAL_LINKS.instagramTech.shortLabel}</span>
                </a>

                <a
                  href={SOCIAL_LINKS.instagramPersonal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ios-glass-pill px-4 py-2.5 rounded-full inline-flex items-center gap-2 text-xs font-semibold min-h-[44px]"
                  aria-label={SOCIAL_LINKS.instagramPersonal.label}
                >
                  <Instagram size={16} aria-hidden="true" />
                  <span>IG · {SOCIAL_LINKS.instagramPersonal.shortLabel}</span>
                </a>

                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ios-glass-pill w-11 h-11 rounded-full flex items-center justify-center hover:text-[#25D366]"
                  aria-label="WhatsApp Channel"
                  title="WhatsApp"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                </a>

                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ios-glass-pill w-11 h-11 rounded-full flex items-center justify-center hover:text-[#0077B5]"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Right Side: Form */}
          <FadeIn delay={0.3} y={30}>
            <form onSubmit={handleSubmit} className="ios-glass-card flex flex-col gap-5 w-full p-6 sm:p-8">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs uppercase tracking-widest text-[var(--text-secondary)] font-semibold">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Name"
                  className="ios-input w-full px-4 py-3 text-sm"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs uppercase tracking-widest text-[var(--text-secondary)] font-semibold">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com"
                  className="ios-input w-full px-4 py-3 text-sm"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs uppercase tracking-widest text-[var(--text-secondary)] font-semibold">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can Menni Kiran Kumar help you?"
                  className="ios-input w-full px-4 py-3 text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="ios-cta w-full rounded-full font-semibold uppercase tracking-widest py-3.5 mt-2 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer min-h-[44px]"
              >
                <span data-no-scramble="true">{status === 'opened' ? 'Email Draft Opened' : 'Send Message'}</span>
                {status !== 'opened' && <Send size={16} aria-hidden="true" />}
              </button>
              {status === 'opened' && (
                <p role="status" aria-live="polite" className="text-xs text-[var(--text-secondary)]">
                  Your email app should open with this message ready. Please review and send it there.
                </p>
              )}
            </form>
          </FadeIn>
        </div>

        {/* Shared Footer Section */}
        <Footer onNavClick={onNavClick} />
      </div>
    </section>
  );
};

export default ContactSection;
