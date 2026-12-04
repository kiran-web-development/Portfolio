# MENNI.in Website Upgrade — Product Requirements Document

**Version:** 1.0  
**Prepared:** 4 December 2026  
**Repository:** https://github.com/kiran-web-development/Portfolio  
**Production branch:** main  
**Implementation branch:** upgrade/menni-in-complete  
**Pull request:** https://github.com/kiran-web-development/Portfolio/pull/1  
**Status:** Draft implementation; review and validation required before merge

## 1. Executive summary

This PRD defines the complete upgrade of MENNI.in while preserving the current MENNI visual identity, React/Vite application, Framer Motion interactions and Sanity-powered content. It also includes the complete source contents of every file changed or added in the current implementation branch.

The upgrade improves homepage SEO metadata, social previews, crawl discovery, known project links, contact-form honesty, text accessibility, blog engagement integrity and browser-side token persistence. The work is isolated on a feature branch; the production branch is unchanged.

## 2. Product vision and goals

Deliver a professional portfolio and technical blog that helps recruiters, developers, hackathon organisers and collaborators understand Kiran's profile and inspect his work.

Success means:
- Preserve the current visual identity, theme controls, glass-card surfaces and section structure.
- Present accurate career positioning and verified achievements.
- Provide working project, repository, resume and social links.
- Make public pages more discoverable and shareable.
- Never claim that a message was sent or a backend action succeeded unless it did.
- Keep privileged credentials out of browser storage and, ultimately, out of the client bundle.
- Validate desktop, mobile, keyboard, accessibility, SEO and build behaviour before production release.

## 3. Scope

### Included in the current implementation branch
- Homepage title and description, canonical URL, Open Graph/Twitter metadata, Person JSON-LD and useful static fallback text.
- Initial robots.txt and sitemap.xml.
- Central project/social link corrections using known repository and deployment URLs.
- Prefilled mailto hand-off for the main contact form and article enquiry form.
- Removal of text-node scrambling; existing Framer Motion/FadeIn visuals remain.
- New/default blog posts start with zero views, zero likes and no seeded reviews; random engagement values removed.
- Sanity token is no longer persisted to sessionStorage.
- Full changed-file source appendix below.

### Required for complete production release but not implemented yet
- Real transactional email API behind a server endpoint, with validation, rate limiting and spam protection.
- Server-side authenticated Sanity write API; the current client still performs direct writes using a token held in React memory.
- Persistent shared blog views, likes and moderated reviews.
- SSR or prerendering for the homepage, blog index and every published blog route.
- Dynamic sitemap entries for published posts.
- A real OG image asset at /og-image.png.
- Full project/social/resume/CMS content verification.
- Automated tests, Lighthouse, browser and accessibility validation.

## 4. Users and primary journeys

**Recruiter:** Opens homepage, understands professional profile, checks skills/projects, opens repository/live demos and downloads resume or contacts Kiran.

**Developer/collaborator:** Inspects technical projects, follows source repositories and reads relevant articles.

**Blog reader:** Browses/searches posts, reads a post and may prepare an email enquiry or submit feedback.

**Site owner:** Uses the dashboard to manage Sanity blog content. Production-grade server-side authorisation remains a release requirement.

## 5. Functional requirements and acceptance criteria

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-01 | SEO metadata | Homepage has a unique title, description, canonical, OG/Twitter tags and valid Person JSON-LD. OG image must exist before release. |
| FR-02 | Static fallback | Initial HTML contains an H1, useful description and navigation before React loads. Full prerendering remains pending. |
| FR-03 | Crawl discovery | robots.txt references sitemap.xml; sitemap lists all canonical public pages, including published blog posts after dynamic generation is added. |
| FR-04 | Project links | Every visible repo/live link opens the intended destination; unresolved URLs remain TODOs, not fabricated URLs. |
| FR-05 | Main contact form | Validated form creates a prefilled email draft and clearly says visitor must review/send it. It must not claim the email was delivered. |
| FR-06 | Article enquiry | Email draft includes selected article title and user details; delivery is not claimed. |
| FR-07 | Accessibility | No DOM random-character rewriting; text remains selectable, copyable and readable by assistive technology; reduced-motion support remains. |
| FR-08 | Blog metrics | Seed/new posts start at zero views/likes and no fake reviews. Migrate/clear old localStorage sample records safely. |
| FR-09 | CMS security | No token in localStorage/sessionStorage. Production writes must use a server-side authenticated API and a server-only secret. |

## 6. Non-functional requirements

- **Visual:** Preserve MENNI colours, glass cards, typography, page sections and dark/light themes.
- **Responsive:** Support mobile, tablet and desktop without horizontal overflow.
- **Accessible:** Semantic headings, image alt text, keyboard focus, labelled forms, live status announcements and reduced motion.
- **Security:** No privileged API secret in frontend bundle; validate and rate-limit form/API inputs; protect admin writes server-side.
- **Performance:** Optimise images, lazy-load below-fold media, minimise layout shift and measure Core Web Vitals.

## 7. Architecture constraints

Keep React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Sanity and the existing GitHub repository. Avoid replacing existing sections or design components without a requirement.

## 8. File-level change map

| Repository path | Change |
|---|---|
| index.html | Metadata, canonical, social tags, Person JSON-LD and static fallback |
| public/robots.txt | Crawler rules and sitemap location |
| public/sitemap.xml | Initial homepage/blog sitemap |
| src/config/socials.ts | Known project/social destinations |
| src/components/ContactSection.tsx | Main contact email hand-off |
| src/components/BlogPostDetail.tsx | Article enquiry email hand-off |
| src/utils/textScramble.ts | Stop mutating real text nodes |
| src/App.tsx | Remove persisted token; zero seed/new engagement; remove sample reviews |
| MENNI-UPGRADE-PLAN.md | Implementation notes and remaining work |
| MENNI-UPGRADE-PRD.md | This product requirements document and complete implementation source appendix |

No package.json dependency changes were made in this branch.

## 9. Delivery phases

**Phase A — current PR:** SEO foundation, static fallback, robots/sitemap, link corrections, mailto hand-off, text integrity, non-fabricated engagement and no token persistence.

**Phase B — backend:** Add server-side email delivery and authenticated Sanity write endpoints.

**Phase C — blog/SEO:** Persist engagement and moderated reviews; prerender public blog routes; dynamically generate sitemap and per-article metadata.

**Phase D — quality/release:** Verify all external links and content; run build, lint, browser, mobile, accessibility, Lighthouse and Search Console checks; then merge and smoke-test production.

## 10. Release checklist

- [ ] Homepage metadata and canonical validated.
- [ ] OG image uploaded and preview checked.
- [ ] Person JSON-LD validated.
- [ ] robots.txt and complete sitemap reachable.
- [ ] All project/live/social links verified.
- [ ] Contact and article enquiry hand-offs tested.
- [ ] Old localStorage sample data migrated or removed safely.
- [ ] Sanity privileged writes moved server-side.
- [ ] Blog views/likes/reviews persisted and moderated.
- [ ] Public blog pages prerendered with unique metadata.
- [ ] TypeScript build and lint pass.
- [ ] Mobile, keyboard, reduced-motion and accessibility tests pass.
- [ ] Lighthouse and production smoke tests pass.

## 11. Known risks and limitations

1. Contact uses mailto, not a server-side email API.
2. Sanity writes still happen from the browser while the editor is authenticated; token persistence was removed, but this is not a secure production architecture.
3. Blog views/likes/reviews remain browser-local. Existing localStorage may retain older sample records.
4. Homepage fallback HTML is not full SSR or full blog-route prerendering.
5. The OG image path is configured but the actual file is not part of this PR.
6. KMG has a known repository but no confirmed live URL.
7. Personal GitHub profile URL requires confirmation; the known technical profile remains the configured fallback.
8. Build, lint, browser and Lighthouse testing have not yet been performed.

## 12. Repository status

- PR #1: open, draft, not merged.
- Branch: upgrade/menni-in-complete
- Target: main
- Live production branch has not been modified.

---

# Appendix A — Complete changed-file source code

All contents below are complete snapshots fetched from the implementation branch. Paths are relative to the repository root.

## index.html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#111111" />
    <title>Menni Kiran Kumar | AI Engineer &amp; Web Developer</title>
    <meta name="description" content="Portfolio of Menni Kiran Kumar — AI engineer and web developer building intelligent applications with computer vision, React and modern web technologies. Explore projects, skills and technical writing." />
    <link rel="canonical" href="https://www.menni.in/" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="MENNI — Kiran Kumar" />
    <meta property="og:title" content="Menni Kiran Kumar | AI Engineer &amp; Web Developer" />
    <meta property="og:description" content="Explore the portfolio, AI projects, web applications and technical writing of Menni Kiran Kumar." />
    <meta property="og:url" content="https://www.menni.in/" />
    <meta property="og:image" content="https://www.menni.in/og-image.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Menni Kiran Kumar | AI Engineer &amp; Web Developer" />
    <meta name="twitter:description" content="AI, computer vision and modern web development projects by Menni Kiran Kumar." />
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Menni Kiran Kumar",
        "url": "https://www.menni.in/",
        "jobTitle": "AI Engineer and Web Developer",
        "sameAs": [
          "https://github.com/kiran-web-development",
          "https://www.linkedin.com/in/mennikiran"
        ],
        "knowsAbout": ["Artificial Intelligence", "Computer Vision", "Web Development", "React", "TypeScript"]
      }
    </script>
    <!-- Apply the saved theme before React paints to avoid a theme flash. -->
    <script>
      (function () {
        try {
          var saved = localStorage.getItem('kiran_portfolio_theme');
          var theme = saved === 'light' || saved === 'dark'
            ? saved
            : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
          document.documentElement.setAttribute('data-theme', theme);
          document.documentElement.style.colorScheme = theme;
        } catch (e) {
          document.documentElement.setAttribute('data-theme', 'dark');
        }
      })();
    </script>
  </head>
  <body>
    <div id="root">
      <main>
        <h1>Menni Kiran Kumar — AI Engineer &amp; Web Developer</h1>
        <p>Welcome to the portfolio of Menni Kiran Kumar. I build web applications and AI-powered projects, with a focus on computer vision, React, TypeScript and practical software engineering.</p>
        <nav aria-label="Portfolio sections">
          <a href="/#about">About</a>
          <a href="/#skills">Skills</a>
          <a href="/#projects">Projects</a>
          <a href="/blog">Technical blog</a>
          <a href="/#contact">Contact</a>
        </nav>
        <p>Explore selected work including medical image analysis, skin disease classification and web development projects.</p>
      </main>
    </div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```


## public/robots.txt

```text
User-agent: *
Allow: /

Sitemap: https://www.menni.in/sitemap.xml
```


## public/sitemap.xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://www.menni.in/</loc></url>
  <url><loc>https://www.menni.in/blog</loc></url>
</urlset>
```


## src/config/socials.ts

```typescript
// Unified social profiles and dedicated project URLs.

export const SOCIAL_LINKS = {
  email: 'mennikiran@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mennikiran',
  whatsapp: 'https://wa.me/919390227632',
  githubTech: {
    label: 'GitHub · Tech (@kiran-web-development)',
    shortLabel: 'Tech',
    handle: '@kiran-web-development',
    url: 'https://github.com/kiran-web-development',
  },
  githubPersonal: {
    label: 'GitHub · Personal (@mennikiran)',
    shortLabel: 'Personal',
    handle: '@mennikiran',
    // The personal handle could not be independently verified; keep the known public profile until confirmed.
    url: 'https://github.com/kiran-web-development',
  },
  instagramTech: {
    label: 'Instagram · Tech (@mennitechtips)',
    shortLabel: 'Tech',
    handle: '@mennitechtips',
    url: 'https://www.instagram.com/mennitechtips/',
  },
  instagramPersonal: {
    label: 'Instagram · Personal (@mennikiran)',
    shortLabel: 'Personal',
    handle: '@mennikiran',
    url: 'https://www.instagram.com/mennikiran/',
  },
} as const;

export const HERO_LINKS = {
  kiranMomentsGallery: 'https://github.com/kiran-web-development/KMG',
  btechMemories: 'https://github.com/kiran-web-development/CYNOSURE-2K25-TELE-HEALTH',
} as const;

export const PROJECT_DEDICATED_LINKS = {
  aiMedicalImageSystem: {
    githubUrl: 'https://github.com/kiran-web-development/rapid-medical-vision',
    liveUrl: 'https://rapid-medical-vision.vercel.app/',
  },
  kmgPhotographyGallery: {
    githubUrl: 'https://github.com/kiran-web-development/KMG',
    liveUrl: '#todo-kmg-gallery-live-url',
  },
  cynosureHackathonProject: {
    githubUrl: 'https://github.com/kiran-web-development/CYNOSURE-2K25-TELE-HEALTH',
    liveUrl: 'https://kiran-web-development.github.io/CYNOSURE-2K25-TELE-HEALTH/',
  },
} as const;

export function isTodoPlaceholderUrl(url: string): boolean {
  return !url || url.startsWith('#todo-');
}

export function isCircularRootUrl(url?: string): boolean {
  if (!url) return true;
  const normalized = url.trim().replace(/\/+$/, '').toLowerCase();
  return (
    normalized === 'https://menni.in' ||
    normalized === 'http://menni.in' ||
    normalized === 'https://www.menni.in' ||
    normalized === 'http://www.menni.in' ||
    normalized === 'https://github.com/kiran-web-development'
  );
}
```


## src/utils/textScramble.ts

```typescript
import { useEffect } from 'react';

/**
 * Keep text content intact for search engines, screen readers and copy/paste.
 * The visual reveal is handled by the existing FadeIn/Framer Motion components.
 */
export function usePageTextScramble(_viewKey: string, _motionPaused: boolean) {
  useEffect(() => {
    // Intentionally no DOM text mutation. The previous character-scramble effect
    // rewrote real text nodes and could expose gibberish to crawlers and assistive tech.
  }, []);
}
```


## src/components/ContactSection.tsx

```tsx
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
```


## src/components/BlogPostDetail.tsx

```tsx
import React, { useState } from 'react';
import type { BlogPost, Review } from '../types/blog';
import { ArrowLeft, LayoutDashboard, Heart, Star, Send, Mail, User, MessageSquare } from 'lucide-react';
import FadeIn from './FadeIn';
import Footer from './Footer';

interface BlogPostDetailProps {
  post: BlogPost;
  onGoBack: () => void;
  onGoToDashboard: () => void;
  onLike: (id: string) => void;
  onAddReview: (id: string, review: Review) => void;
  onNavClick?: (sectionId: string) => void;
}

export const BlogPostDetail: React.FC<BlogPostDetailProps> = ({
  post,
  onGoBack,
  onGoToDashboard,
  onLike,
  onAddReview,
  onNavClick,
}) => {
  const [hasLiked, setHasLiked] = useState(false);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  const handleLike = () => {
    if (!hasLiked) {
      onLike(post.id);
      setHasLiked(true);
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewerName.trim() && reviewComment.trim() && reviewRating > 0) {
      const newReview: Review = {
        name: reviewerName.trim(),
        rating: reviewRating,
        comment: reviewComment.trim(),
        date: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
      };
      onAddReview(post.id, newReview);
      setReviewerName('');
      setReviewComment('');
      setReviewRating(5);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Question about: ${post.title}`);
    const body = encodeURIComponent(
      `Name: ${contactName.trim()}\nEmail: ${contactEmail.trim()}\n\nMessage:\n${contactMsg.trim()}`
    );
    window.location.href = `mailto:mennikiran@gmail.com?subject=${subject}&body=${body}`;
    setContactSubmitted(true);
  };

  const paragraphs = post.content.split('\n\n').filter(Boolean);
  const totalReviews = post.reviews?.length || 0;
  const avgRating = totalReviews
    ? (post.reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(1)
    : 0;

  return (
    <div className="min-h-screen w-full bg-transparent text-[var(--text-primary)] px-[clamp(14px,2vw,28px)] pt-16 sm:pt-[72px] pb-24">
      {/* Top Navigation */}
      <FadeIn delay={0} y={-10} className="w-full flex flex-wrap justify-between items-center gap-4 mb-12 border-b border-[var(--divider)] pb-6">
        <button
          type="button"
          onClick={onGoBack}
          className="ios-glass-pill flex items-center gap-2 px-4 py-2 rounded-full uppercase tracking-wider text-xs sm:text-sm font-medium cursor-pointer min-h-[44px]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Articles</span>
        </button>

        <h1 className="text-xl sm:text-2xl font-black uppercase tracking-widest text-[var(--text-primary)] select-none">
          <span>kiran&apos;s</span>
          <span className="text-[var(--accent)]">blog Platform</span>
        </h1>

        <button
          type="button"
          onClick={onGoToDashboard}
          className="ios-glass-pill flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-widest font-semibold cursor-pointer min-h-[44px]"
        >
          <LayoutDashboard size={14} aria-hidden="true" />
          <span>Dashboard</span>
        </button>
      </FadeIn>

      <article className="w-full">
        {/* Post Meta Headers */}
        <FadeIn delay={0.1} y={20} className="mb-8 select-none">
          <span className="ios-glass-pill text-xs uppercase tracking-widest font-bold px-3.5 py-1.5 rounded-full inline-block">
            {post.category}
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-tight mt-4 mb-6 text-[var(--text-primary)]">
            {post.title}
          </h2>
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[var(--divider)] py-4 text-xs text-[var(--text-secondary)] font-medium">
            <div className="flex items-center gap-4">
              <span>Published: {post.date}</span>
              <span aria-hidden="true">•</span>
              <span>{post.readTime}</span>
              <span aria-hidden="true">•</span>
              <span data-no-scramble="true">{post.views} Views</span>
            </div>

            {/* Sticky Actions Header */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={handleLike}
                disabled={hasLiked}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full transition-all cursor-pointer min-h-[40px] ${
                  hasLiked
                    ? 'bg-[#6e122d] border border-[#eebf6d]/40 text-[#f0f0e7] font-bold'
                    : 'ios-glass-pill hover:text-[var(--accent)]'
                }`}
              >
                <Heart size={14} aria-hidden="true" className={hasLiked ? 'fill-current' : ''} />
                <span data-no-scramble="true">{hasLiked ? 'Liked!' : 'Like'} ({post.likes})</span>
              </button>
              {avgRating !== 0 && (
                <div className="ios-glass-pill flex items-center gap-1 text-[var(--palette-gold)] font-bold px-3.5 py-2 rounded-full">
                  <Star size={13} className="fill-current" aria-hidden="true" />
                  <span data-no-scramble="true">{avgRating} ({totalReviews})</span>
                </div>
              )}
            </div>
          </div>
        </FadeIn>

        {/* Hero Image */}
        <FadeIn delay={0.2} y={30} className="ios-glass-card mb-10 w-full h-[240px] sm:h-[400px] overflow-hidden select-none p-2">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover rounded-[20px] pointer-events-none" />
        </FadeIn>

        {/* Post Content Body */}
        <FadeIn delay={0.3} y={20} className="ios-glass-card p-6 sm:p-10 mb-14 text-[var(--text-primary)] font-normal leading-relaxed text-base sm:text-lg">
          {paragraphs.map((para, idx) => (
            <p key={idx} className="mb-6 last:mb-0 whitespace-pre-line text-left">
              {para}
            </p>
          ))}
        </FadeIn>

        {/* Grid for Reviews & Contact Decks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-[var(--divider)] pt-12 mb-10">
          {/* Deck A: Post Contact Form */}
          <FadeIn delay={0.1} y={35} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wider text-[var(--text-primary)] flex items-center gap-2">
                <Mail size={18} className="text-[var(--accent)]" aria-hidden="true" />
                <span>Discuss Post</span>
              </h3>
              <p className="text-xs text-[var(--text-secondary)] font-normal leading-relaxed">
                Have any doubts, questions, or ideas about this specific topic? Send Menni Kiran Kumar a direct query.
              </p>
            </div>

            <form onSubmit={handleContactSubmit} className="ios-glass-card flex flex-col gap-4 p-6">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="post-contact-name" className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                  Name
                </label>
                <input
                  id="post-contact-name"
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Your Name"
                  className="ios-input px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="post-contact-email" className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                  Email
                </label>
                <input
                  id="post-contact-email"
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="ios-input px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="post-contact-msg" className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                  Message
                </label>
                <textarea
                  id="post-contact-msg"
                  required
                  rows={3}
                  value={contactMsg}
                  onChange={(e) => setContactMsg(e.target.value)}
                  placeholder={`Question regarding "${post.title.substring(0, 25)}..."`}
                  className="ios-input px-3.5 py-2.5 text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="ios-cta w-full py-2.5 rounded-full font-semibold text-xs uppercase tracking-widest active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer min-h-[44px]"
              >
                <span data-no-scramble="true">{contactSubmitted ? 'Email Draft Opened' : 'Send Query'}</span>
                {!contactSubmitted && <Send size={12} aria-hidden="true" />}
              </button>
              {contactSubmitted && (
                <p role="status" aria-live="polite" className="text-xs text-[var(--text-secondary)]">
                  Your email app should open with this message ready. Review and send it there.
                </p>
              )}
            </form>
          </FadeIn>

          {/* Deck B: Rating Form */}
          <FadeIn delay={0.2} y={35} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wider text-[var(--text-primary)] flex items-center gap-2">
                <MessageSquare size={18} className="text-[var(--accent)]" aria-hidden="true" />
                <span>Write a Review</span>
              </h3>
              <p className="text-xs text-[var(--text-secondary)] font-normal leading-relaxed">
                Enjoyed the read? Share your thoughts and rate this post to help improve future content.
              </p>
            </div>

            <form onSubmit={handleReviewSubmit} className="ios-glass-card flex flex-col gap-4 p-6">
              {/* Star Selector */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold">Your Rating</span>
                <div className="flex gap-1.5 py-1">
                  {[1, 2, 3, 4, 5].map((starVal) => {
                    const isActive = hoverRating !== null ? starVal <= hoverRating : starVal <= reviewRating;
                    return (
                      <button
                        key={starVal}
                        type="button"
                        aria-label={`Rate ${starVal} out of 5 stars`}
                        onClick={() => setReviewRating(starVal)}
                        onMouseEnter={() => setHoverRating(starVal)}
                        onMouseLeave={() => setHoverRating(null)}
                        className="text-2xl transition-transform hover:scale-110 cursor-pointer"
                      >
                        <span className={isActive ? 'text-[var(--palette-gold)]' : 'text-[var(--text-muted)]'}>★</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="review-name" className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                  Name
                </label>
                <input
                  id="review-name"
                  type="text"
                  required
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="Anonymous Reader"
                  className="ios-input px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="review-comment" className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                  Comment
                </label>
                <textarea
                  id="review-comment"
                  required
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Loved the layout explanation..."
                  className="ios-input px-3.5 py-2.5 text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="ios-cta w-full py-2.5 rounded-full font-semibold text-xs uppercase tracking-widest active:scale-95 transition-all cursor-pointer min-h-[44px]"
              >
                Submit Review
              </button>
            </form>
          </FadeIn>
        </div>

        {/* Existing Reviews List */}
        <FadeIn delay={0.1} y={30} className="border-t border-[var(--divider)] pt-10 select-none">
          <h4 className="text-lg font-bold uppercase tracking-wider text-[var(--text-primary)] mb-6 flex items-center gap-2">
            <span data-no-scramble="true">Reviews ({totalReviews})</span>
          </h4>

          {totalReviews > 0 ? (
            <div className="flex flex-col gap-4">
              {post.reviews.map((rev, index) => (
                <div
                  key={index}
                  className="ios-glass-card p-5 flex flex-col gap-3"
                >
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[var(--accent-soft)] flex items-center justify-center text-xs font-bold text-[var(--accent)]">
                        <User size={14} aria-hidden="true" />
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="font-semibold text-[var(--text-primary)]">{rev.name}</span>
                        <span className="text-[10px] text-[var(--text-muted)] font-normal">{rev.date}</span>
                      </div>
                    </div>
                    {/* Stars Display */}
                    <div className="flex text-sm" aria-label={`${rev.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <span key={starIdx} className={starIdx < rev.rating ? 'text-[var(--palette-gold)]' : 'text-[var(--text-muted)] opacity-30'}>
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] font-normal leading-relaxed text-left pl-10">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="ios-glass-card text-center py-12">
              <p className="text-[var(--text-muted)] text-sm font-normal uppercase tracking-wider">
                No reviews yet. Be the first to share your thoughts!
              </p>
            </div>
          )}
        </FadeIn>

        {/* Shared Footer Section */}
        <Footer onNavClick={onNavClick} />
      </article>
    </div>
  );
};

export default BlogPostDetail;
```


## src/App.tsx

```tsx
import { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  sanityClient,
  createSanityWriteClient,
  verifySanityToken,
  type SanityHeroData,
  type SanityAboutData,
  type SanitySkillCategory,
  type SanityProject,
  type SanityBlogDoc,
} from './sanityClient';
import BackgroundStack from './components/BackgroundStack';
import ThemeAndMotionBar, { type ThemeMode } from './components/ThemeAndMotionBar';
import { usePageTextScramble } from './utils/textScramble';
import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import BlogHome from './components/BlogHome';
import BlogPostDetail from './components/BlogPostDetail';
import BlogDashboard, { type DashboardAuthSession } from './components/BlogDashboard';
import type { BlogPost, Review } from './types/blog';
import {
  parseRouteFromLocation,
  buildPathForRoute,
  type AppView,
} from './utils/routing';

const THEME_STORAGE_KEY = 'kiran_portfolio_theme';

// Preloaded default blogs to match Menni Kiran Kumar's background
const DEFAULT_POSTS: BlogPost[] = [
  {
    id: 'ai-medical-image',
    title: 'Integrating AI in Modern Medical Image Analysis',
    category: 'AI & React',
    readTime: '6 min read',
    date: 'Jun 08, 2026',
    image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
    status: 'published',
    views: 0,
    likes: 0,
    content: `AI-powered analysis of medical images is revolutionizing clinical diagnostics. In this article, we explore how deep learning models are trained on DICOM datasets and how to build a web-based interface using React, Vite, and TypeScript to visualize predictions in real time.\n\nFirst, we tackle DICOM parsing. Since browser environments cannot read raw DICOM headers out of the box, we utilize specialized parsers to extract pixel arrays and metadata (like patient data and pixel spacing). Once parsed, the rendering canvas maps the Hounsfield units to 8-bit grayscale values.\n\nNext, we integrate the computer vision inference layer. We discuss setting up client-side ONNX Runtime Web instances or secure endpoints. The article details how user tasks are logged and managed efficiently in our database to track patient diagnostics history.`,
    reviews: [],
  },
  {
    id: 'supabase-gallery',
    title: 'Designing a Collaborative Gallery with Supabase Auth',
    category: 'Web & Supabase',
    readTime: '4 min read',
    date: 'May 24, 2026',
    image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
    status: 'published',
    views: 0,
    likes: 0,
    content: `Authentication and storage management are two core pillars of modern web apps. Let's walk through building KMG Photography Gallery—a collaborative sharing platform where users can create profiles, upload images, and interact in real time.\n\nWe utilize Supabase for authentication and database management. Email/password authentication is wired through standard hook wrappers, giving users a seamless sign-up and session experience. Row-Level Security (RLS) is enabled on our tables to guarantee that only the post owners can edit or delete their uploaded graphics.\n\nFor file uploads, we configure Supabase Storage buckets. The user drags an image, we perform client-side optimization to compress it, upload it via the Supabase SDK, and store the public URL in our media table. High-speed caching is configured to ensure fast loading on grid views.`,
    reviews: [],
  },
  {
    id: 'hackathon-uiux',
    title: 'UI/UX Strategies for Hackathon Winning Submissions',
    category: 'Team Lead',
    readTime: '5 min read',
    date: 'Apr 15, 2026',
    image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
    status: 'published',
    views: 0,
    likes: 0,
    content: `In hackathons like Cynosure 2K25, visual appeal and seamless UX make up half the victory. Leading a team of developers requires clear guidelines, wireframing, and interactive visual designs that make the submission stand out.\n\nWe focus on styling foundations: typography, layout, and visual feedback. Using a high-contrast dark theme combined with curated color gradients (such as matching our metallic headers) will wow judges at first glance.\n\nWe discuss how to build rapid prototypes, use Framer Motion for micro-animations that show polished effort, and create clear user flows that communicate product value in under 2 minutes of demonstration.`,
    reviews: [],
  },
];

function loadInitialPosts(): BlogPost[] {
  const saved = localStorage.getItem('kiran_blog_posts');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch {
      // Fall back to default posts if stored JSON is malformed
    }
  }
  localStorage.setItem('kiran_blog_posts', JSON.stringify(DEFAULT_POSTS));
  return DEFAULT_POSTS;
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'dark';
  }
}

function getInitialReducedMotion(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

function App() {
  const initialRoute = parseRouteFromLocation(window.location.pathname);
  const [currentView, setCurrentView] = useState<AppView>(initialRoute.view);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(initialRoute.postId);
  const [posts, setPosts] = useState<BlogPost[]>(loadInitialPosts);
  const [heroData, setHeroData] = useState<SanityHeroData | null>(null);
  const [aboutData, setAboutData] = useState<SanityAboutData | null>(null);
  const [skillsData, setSkillsData] = useState<SanitySkillCategory[] | null>(null);
  const [projectsData, setProjectsData] = useState<SanityProject[] | null>(null);

  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [motionPaused, setMotionPaused] = useState<boolean>(getInitialReducedMotion);

  const [authSession, setAuthSession] = useState<DashboardAuthSession | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [cmsNotice, setCmsNotice] = useState<string | null>(null);

  // Sync theme attribute & color-scheme CSS property
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  // Sync motion pause attribute & listen for OS reduced-motion preference changes
  useEffect(() => {
    document.documentElement.setAttribute('data-motion-paused', String(motionPaused));
  }, [motionPaused]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setMotionPaused(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  // Sync browser Back / Forward navigation with view state
  useEffect(() => {
    const handlePopState = () => {
      const next = parseRouteFromLocation(window.location.pathname);
      setCurrentView(next.view);
      setSelectedPostId(next.postId);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = useCallback((view: AppView, postId: string | null = null) => {
    const targetPath = buildPathForRoute(view, postId);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ view, postId }, '', targetPath);
    }
    setCurrentView(view);
    setSelectedPostId(postId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Ponytail-style full-page text scramble on scroll & view switches
  usePageTextScramble(
    `${currentView}:${selectedPostId || ''}:${authSession ? 'auth' : 'guest'}`,
    motionPaused
  );

  // Fetch Sanity CMS data and subscribe to live updates
  useEffect(() => {
    const fetchData = async () => {
      try {
        const hero = await sanityClient.fetch(`*[_type == "hero"][0] {
          ...,
          "resumeFileUrl": resumeFile.asset->url,
          "profileImageUrl": profileImage.asset->url
        }`);
        if (hero) setHeroData(hero);

        const about = await sanityClient.fetch(`*[_type == "about"][0] {
          ...,
          "moonImageUrl": moonImage.asset->url,
          "legoImageUrl": legoImage.asset->url,
          "decorObject1Url": decorObject1.asset->url,
          "decorObject2Url": decorObject2.asset->url
        }`);
        if (about) setAboutData(about);

        const skills = await sanityClient.fetch(`*[_type == "skillCategory"] | order(num asc)`);
        if (skills && skills.length > 0) setSkillsData(skills);

        const projects = await sanityClient.fetch(`*[_type == "project"] | order(num asc) {
          ...,
          "imageUrl": image.asset->url
        }`);
        if (projects && projects.length > 0) setProjectsData(projects);

        const blogs = await sanityClient.fetch<SanityBlogDoc[]>(`*[_type == "blogPost"] | order(date desc) {
          ...,
          "imageUrl": coverImage.asset->url
        }`);
        if (blogs && blogs.length > 0) {
          const mappedBlogs: BlogPost[] = blogs.map((b: SanityBlogDoc) => ({
            id: b.slug?.current || b._id,
            sanityId: b._id,
            title: b.title,
            category: b.category,
            readTime: b.readTime,
            date: b.date,
            image: b.imageUrl || DEFAULT_POSTS[0].image,
            status: b.status || 'published',
            views: b.views || 0,
            likes: b.likes || 0,
            content: b.content,
            reviews: b.reviews || [],
          }));
          setPosts(mappedBlogs);
        }
      } catch (err) {
        console.warn('Failed to fetch from Sanity, using local data:', err);
      }
    };

    fetchData();

    const subscription = sanityClient
      .listen(`*[_type in ["hero", "about", "skillCategory", "project", "blogPost"]]`)
      .subscribe(() => {
        fetchData();
      });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const savePosts = (updatedPosts: BlogPost[]) => {
    setPosts(updatedPosts);
    localStorage.setItem('kiran_blog_posts', JSON.stringify(updatedPosts));
  };

  const handleSignIn = async (token: string) => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      const user = await verifySanityToken(token);
      const nextSession: DashboardAuthSession = { user, token: token.trim() };
      setAuthSession(nextSession);
      setCmsNotice('Authenticated with Sanity CMS. Live dashboard writes enabled.');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : null;
      setAuthError(
        msg || 'Authentication failed. Check your Sanity API token and CORS settings.'
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = () => {
    setAuthSession(null);
    setCmsNotice(null);
  };

  const handleScrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavClick = (id: string) => {
    if (currentView !== 'portfolio') {
      navigateTo('portfolio');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // 1. Increment Views & Select Post
  const handlePostSelect = (id: string) => {
    const updated = posts.map((p) =>
      p.id === id ? { ...p, views: p.views + 1 } : p
    );
    savePosts(updated);
    navigateTo('post', id);
  };

  // 2. Click Like
  const handleLikePost = (id: string) => {
    const updated = posts.map((p) =>
      p.id === id ? { ...p, likes: p.likes + 1 } : p
    );
    savePosts(updated);
  };

  // 3. Add Review
  const handleAddReview = (id: string, review: Review) => {
    const updated = posts.map((p) =>
      p.id === id ? { ...p, reviews: [review, ...(p.reviews || [])] } : p
    );
    savePosts(updated);
  };

  // 4. Create Article (gated behind verified Sanity authSession)
  const handleCreatePost = async (
    newPost: Omit<BlogPost, 'id' | 'views' | 'likes' | 'reviews' | 'date'>
  ) => {
    if (!authSession) return;
    const slug =
      newPost.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') +
      '-' +
      Date.now();
    const post: BlogPost = {
      ...newPost,
      id: slug,
      views: 0,
      likes: 0,
      reviews: [],
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };
    savePosts([post, ...posts]);

    try {
      const writeClient = createSanityWriteClient(authSession.token);
      const created = await writeClient.create({
        _type: 'blogPost',
        title: post.title,
        slug: { _type: 'slug', current: slug },
        category: post.category,
        readTime: post.readTime,
        date: post.date,
        status: post.status,
        views: post.views,
        likes: post.likes,
        content: post.content,
        reviews: [],
      });
      setPosts((prev) => {
        const next = prev.map((item) =>
          item.id === slug ? { ...item, sanityId: created._id } : item
        );
        localStorage.setItem('kiran_blog_posts', JSON.stringify(next));
        return next;
      });
      setCmsNotice(`Saved "${post.title}" to Sanity CMS and local storage.`);
    } catch {
      setCmsNotice('Saved locally; Sanity write failed (check editor token permissions).');
    }
  };

  // 5. Update Article
  const handleUpdatePost = async (updatedPost: BlogPost) => {
    if (!authSession) return;
    const updated = posts.map((p) => (p.id === updatedPost.id ? updatedPost : p));
    savePosts(updated);

    if (updatedPost.sanityId) {
      try {
        const writeClient = createSanityWriteClient(authSession.token);
        await writeClient
          .patch(updatedPost.sanityId)
          .set({
            title: updatedPost.title,
            category: updatedPost.category,
            readTime: updatedPost.readTime,
            content: updatedPost.content,
            status: updatedPost.status,
          })
          .commit();
        setCmsNotice(`Updated "${updatedPost.title}" in Sanity CMS.`);
      } catch {
        setCmsNotice('Updated locally; Sanity patch failed (check editor token permissions).');
      }
    }
  };

  // 6. Delete Article
  const handleDeletePost = async (id: string) => {
    if (!authSession) return;
    const target = posts.find((p) => p.id === id);
    if (window.confirm('Are you sure you want to delete this article?')) {
      const updated = posts.filter((p) => p.id !== id);
      savePosts(updated);

      if (target?.sanityId) {
        try {
          const writeClient = createSanityWriteClient(authSession.token);
          await writeClient.delete(target.sanityId);
          setCmsNotice(`Deleted "${target.title}" from Sanity CMS.`);
        } catch {
          setCmsNotice('Deleted locally; Sanity delete failed (check editor token permissions).');
        }
      }
    }
  };

  // 7. Toggle published/draft status
  const handleToggleStatus = async (id: string) => {
    if (!authSession) return;
    const target = posts.find((p) => p.id === id);
    if (!target) return;
    const nextStatus = target.status === 'published' ? ('draft' as const) : ('published' as const);
    const updated = posts.map((p) =>
      p.id === id ? { ...p, status: nextStatus } : p
    );
    savePosts(updated);

    if (target.sanityId) {
      try {
        const writeClient = createSanityWriteClient(authSession.token);
        await writeClient.patch(target.sanityId).set({ status: nextStatus }).commit();
        setCmsNotice(`Updated "${target.title}" status to ${nextStatus} in Sanity CMS.`);
      } catch {
        setCmsNotice('Updated status locally; Sanity patch failed.');
      }
    }
  };

  const selectedPost = posts.find((p) => p.id === selectedPostId);

  const renderActiveView = () => {
    if (currentView === 'blog') {
      return (
        <BlogHome
          posts={posts}
          onPostSelect={handlePostSelect}
          onGoBack={() => navigateTo('portfolio')}
          onGoToDashboard={() => navigateTo('dashboard')}
          onNavClick={handleNavClick}
        />
      );
    }

    if (currentView === 'post') {
      if (selectedPost) {
        return (
          <BlogPostDetail
            post={selectedPost}
            onGoBack={() => navigateTo('blog')}
            onGoToDashboard={() => navigateTo('dashboard')}
            onLike={handleLikePost}
            onAddReview={handleAddReview}
            onNavClick={handleNavClick}
          />
        );
      }

      return (
        <div className="min-h-screen w-full px-[clamp(14px,2vw,28px)] pt-24 pb-20 flex items-center justify-center">
          <div className="ios-glass-card p-8 text-center max-w-md w-full flex flex-col gap-4">
            <h2 className="text-xl font-black uppercase tracking-wider">Article Not Found</h2>
            <p className="text-sm text-[var(--text-secondary)]">
              The requested blog post could not be located.
            </p>
            <button
              type="button"
              onClick={() => navigateTo('blog')}
              className="ios-cta rounded-full py-2.5 px-6 text-xs uppercase tracking-widest font-semibold cursor-pointer min-h-[44px]"
            >
              Back to Blog Feed
            </button>
          </div>
        </div>
      );
    }

    if (currentView === 'dashboard') {
      return (
        <BlogDashboard
          posts={posts}
          authSession={authSession}
          authBusy={authBusy}
          authError={authError}
          cmsNotice={cmsNotice}
          onSignIn={handleSignIn}
          onSignOut={handleSignOut}
          onGoBack={() => navigateTo('blog')}
          onCreatePost={handleCreatePost}
          onUpdatePost={handleUpdatePost}
          onDeletePost={handleDeletePost}
          onToggleStatus={handleToggleStatus}
          onNavClick={handleNavClick}
        />
      );
    }

    return (
      <>
        <HeroSection
          heroData={heroData}
          onContactClick={handleScrollToContact}
          onNavClick={(id) => {
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onBlogClick={() => navigateTo('blog')}
        />
        <MarqueeSection resumeFileUrl={heroData?.resumeFileUrl} />
        <AboutSection aboutData={aboutData} onContactClick={handleScrollToContact} />
        <SkillsSection skills={skillsData || undefined} />
        <ProjectsSection projects={projectsData || undefined} />
        <ContactSection onNavClick={handleNavClick} />
      </>
    );
  };

  return (
    <MotionConfig reducedMotion={motionPaused ? 'user' : 'never'}>
      <BackgroundStack theme={theme} motionPaused={motionPaused} />

      <ThemeAndMotionBar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((prev) => !prev)}
      />

      <main
        id="app-shell"
        className="w-full min-h-screen text-[var(--text-primary)] overflow-x-clip relative z-10"
      >
        {renderActiveView()}
      </main>
    </MotionConfig>
  );
}

export default App;
```


## MENNI-UPGRADE-PLAN.md

```markdown
# MENNI.in upgrade plan

Branch: `upgrade/menni-in-complete`

## Goals
Preserve the current MENNI visual identity, React/Vite application, Framer Motion interactions and Sanity-powered content while improving reliability, discoverability, accessibility and security.

## Included in this implementation
- Clearer homepage title and description, canonical URL, Open Graph/Twitter metadata and Person JSON-LD.
- Meaningful HTML fallback content inside the app root for crawlers and no-JavaScript visitors.
- `robots.txt` and an initial sitemap for the homepage and blog index.
- Corrected known project repository and deployment destinations based on repositories available under the public GitHub account.
- Removed DOM text scrambling because it mutates real text nodes and can expose corrupted text to crawlers and assistive technology.
- Contact form must provide a real hand-off to the configured email client rather than falsely reporting that a message was sent.
- Do not generate fabricated views, likes or reviews for newly created articles.
- Admin session token should not be persisted in browser storage. A secure production CMS write flow still requires a server-side endpoint.

## Remaining production work
1. Configure a transactional email provider (for example Resend) behind a server-side endpoint and add rate limiting, validation and spam protection. The static GitHub Pages deployment cannot safely hold an email API secret.
2. Move Sanity write operations behind an authenticated server-side API. Never put a privileged Sanity token in Vite environment variables or browser storage.
3. Configure prerendering or static generation for each public blog route so article content and per-page metadata are present in initial HTML. The current Vite SPA route fallback is not full SSR.
4. Verify every Sanity CMS document, external social URL, resume asset, project live URL and OG image with the owner before launch.
5. Add Search Console, submit the sitemap, and validate with URL Inspection, Rich Results Test, Lighthouse and PageSpeed Insights.
6. Add automated tests for forms, routing, dashboard permissions and responsive navigation.

## Deployment
Merge this branch into `main` after the local build and preview checks pass. GitHub Pages/Vercel deployment should then publish from the configured production branch. This branch does not modify the live production branch.
```

## Appendix B — Current implementation notes

- This PR changes the files listed in Appendix A only.
- The code is not yet approved for production deployment.
- The code blocks above are the complete file versions from branch upgrade/menni-in-complete at the time this PRD was generated.
