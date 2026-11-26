# Prompt: Upgrade `kiran-web-development/Portfolio` with iOS Glassmorphism, Theme Switcher, OKLab Palette, Ponytail Animations, & Site Fixes

Copy and paste the prompt below directly into your coding agent inside the `kiran-web-development/Portfolio` repository:

---

You are working inside the `kiran-web-development/Portfolio` (`menni.in`) React + TypeScript + Vite repository. Apply the visual styling, theme switcher, animations, and targeted site fixes below **while preserving the existing page structure, component hierarchy, Sanity CMS queries, `localStorage` logic, and core portfolio content**.

## Strict Guardrails
- **Preserve core content and layout:** Do not rewrite bios, remove sections, or change the layout flow of `HeroSection`, `MarqueeSection`, `AboutSection`, `SkillsSection`, `ProjectsSection`, `ContactSection`, `Footer`, `BlogHome`, `BlogPostDetail`, and `BlogDashboard`—apply only the targeted fixes listed in Section 5 below.
- **Full-width edge-to-edge containers:** Remove narrow `max-width` constraints on the outer page, header, and footer wrappers so all views fill the full viewport width with clean responsive side padding (`clamp(14px, 2vw, 28px)`), without altering internal grid structure.

## 1. Color Palette & `45deg` OKLab Gradient
Use this exact 5-color palette (`#d6a443` gold, `#eebf6d` champagne, `#f0f0e7` warm ivory, `#6e122d` deep burgundy, `#1a1a1a` obsidian) and gradient:

```css
:root {
  --palette-gold: #d6a443;
  --palette-champagne: #eebf6d;
  --palette-ivory: #f0f0e7;
  --palette-burgundy: #6e122d;
  --palette-obsidian: #1a1a1a;
  --angle: 45deg;
  --gradient: oklab(74.7% 0.02 0.125), oklab(83% 0.02 0.112), oklab(95.3% -0.004 0.012), oklab(35.6% 0.124 0.021), oklab(21.8% 0 0);
}
```

- **Light iOS Glass Mode (`:root` / `data-theme="light"`):**
  - Backdrop: `background: linear-gradient(var(--angle), var(--gradient));`
  - `--glass-bg: rgba(240, 240, 231, 0.68)`, `--glass-border: rgba(255, 255, 255, 0.72)`, `--text-primary: #1a1a1a`, `--input-bg: rgba(255, 255, 255, 0.66)`
  - Primary CTA & accents: `--accent: #6e122d` (deep burgundy) with `--accent-text: #f0f0e7`
- **Dark iOS Glass Mode (`:root[data-theme="dark"]`):**
  - Backdrop: `background: linear-gradient(var(--angle), #1a1a1a 0%, #3a0d1c 35%, #6e122d 62%, #523b16 84%, #1a1a1a 100%);`
  - `--glass-bg: rgba(26, 26, 26, 0.64)`, `--glass-border: rgba(238, 191, 109, 0.24)`, `--text-primary: #f0f0e7`, `--input-bg: rgba(240, 240, 231, 0.08)`
  - Primary CTA & accents: `--accent: #d6a443` (warm gold) with `--accent-text: #1a1a1a`

## 2. iOS Glassmorphism & Light / Dark Theme Switcher
- **Theme Switcher:** Add a fixed frosted top-right pill toggle (`role="switch"`, `aria-checked`, sun/moon icons + Light/Dark label) defaulting to `window.matchMedia('(prefers-color-scheme: dark)')`. On toggle, update `document.documentElement.setAttribute('data-theme', theme)`, `document.documentElement.style.colorScheme = theme`, the CSS custom properties, the 3D scene lighting, and immediately redraw the background code canvas.
- **Glass Cards:** Style primary cards and panels with `border-radius: 26px`, `backdrop-filter: blur(28px) saturate(180%)` (plus `-webkit-backdrop-filter`), a `1px solid var(--glass-border)` specular border, a subtle inner top highlight (`inset 0 1px 0`), and soft layered shadows.
- **Typography & Controls:** Use the system iOS font stack (`-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif`), frosted rounded inputs (`min-height: 44px`, `border-radius: 14px`), crisp `:focus-visible` rings, tactile primary CTA buttons, and a show/hide password toggle (`aria-pressed` + eye icon) on any password field (such as admin/dashboard sign-in).

## 3. Layered Animated Backgrounds (Strict Z-Index Order)
Mount these fixed `pointer-events: none` background layers behind the app (`main` / `header` / `footer` at `z-index: 10+`) so the palette and code ribbon are never obscured:
1. **`z-index: 0` — CSS Gradient & Orbs:** Full-opacity `linear-gradient(var(--angle), var(--gradient))` (Light) / dark obsidian-burgundy gradient (Dark) with slow drifting radial-gradient orbs as a clean non-WebGL fallback.
2. **`z-index: 1` — Three.js 3D Glass Transmission Canvas:** Slowly drifting 3D glass shapes (torus, spheres, capsule) using `MeshPhysicalMaterial` (`transmission: 0.95`, `ior: 1.45`, `thickness: 2.2`, `roughness: 0.08`, `clearcoat: 1.0`) with subtle pointer parallax and Light/Dark lighting sync. Keep its WebGL background plane subtle/transparent (`opacity <= 0.45`) so it never hides the CSS gradient or code ribbon.
3. **`z-index: 2` — Ponytail.dev-Style Monospace Code-Ribbon Canvas:** Full-viewport 2D `<canvas>` rendering dim monospace code snippets from this repo's stack (`React`, `ONNX`, `Supabase`, `Three.js`) with an undulating, glowing S-curve ribbon sweeping vertically across the screen. Characters inside the ribbon illuminate in a Light/Dark palette gradient and dynamically scramble into ASCII symbols (`*%#$=/10[]{}<>+@`), with a soft cursor-following highlight aura on `pointermove`.

## 4. Full-Page Ponytail.dev Text Scramble Animation & Motion Safety
- Add a lightweight `IntersectionObserver` + `requestAnimationFrame` text-decode utility that sweeps left-to-right from monospace code glyphs (`=%0*#+/[1>]<}|$@{`) into the real text across all leaf text elements (`h1`–`h3`, paragraphs, eyebrows, card titles/descriptions, skill chips, button labels, nav links, KPIs, and footer links) on scroll and on view transitions (`portfolio` / `blog` / `post` / `dashboard`).
- Skip elements containing SVGs, inputs, spinners, live error messages, or the theme toggle so event handlers and markup never break, and preserve `aria-label` with the clean text.
- Add a frosted **`❚❚ Pause motion`** toggle pill and honor `prefers-reduced-motion: reduce` to pause/resume text scrambling, the code-ribbon canvas, drifting orbs, and Three.js animation together.

## 5. Targeted Site, SEO, Routing, & Security Fixes (`menni.in`)
- **Replace circular project and gallery links:** In `ProjectsSection.tsx` and `HeroSection.tsx`, update *AI Medical Image System*, *KMG Photography Gallery*, and *Kiran Moments Gallery* so **View Project** and **Live View** point to each project's dedicated repository and live URL rather than looping back to `menni.in` or the GitHub profile root (flag any missing URLs with a clear `TODO` comment).
- **Unify split social handles:** Reconcile the split links between `MarqueeSection.tsx` (`github.com/kiran-web-development`, `@mennitechtips`) and `Footer.tsx` (`github.com/mennikiran`, `@mennikiran`)—either standardize on one primary account per platform or label both clearly (e.g., *Tech* vs. *Personal*).
- **Fix doubled DOM text in `AboutSection.tsx`:** Keep a single clean `sr-only` (or `aria-label`) copy of the About Me paragraph for screen readers and search crawlers, and mark the animated character-reveal spans `aria-hidden="true"` so letters are not duplicated in the DOM.
- **Sync blog views to real URLs:** In `src/App.tsx`, sync the `currentView` state (`'portfolio'`, `'blog'`, `'post'`, `'dashboard'`) with clean URL paths (`/`, `/blog`, `/blog/:slug`, `/dashboard`) or hash routes using `window.history.pushState` and `popstate` so individual blog posts are shareable, bookmarkable, and work with the browser Back button.
- **Align meta tags and polish hero copy:** Update `index.html` `<title>` and `<meta name="description">` to match your primary role (instead of only *"3D Creator"*), fix hero capitalization (`"Hi, i'm Kiran"` → `"Hi, I'm Kiran"`), and tighten the subtitle into one crisp positioning statement.
- **Protect `BlogDashboard`:** Replace the `?admin=true` query-param gate with real authentication (or a proper sign-in screen with a show/hide password toggle backed by Supabase Auth or Sanity Studio auth) before allowing live CMS writes.

## Verification
Before finishing, verify that:
- All 4 views (`portfolio`, `blog`, `post`, `dashboard`) retain their layout structure, span full screen width, and sync cleanly with browser Back/Forward navigation.
- Toggling the top-right Light/Dark pill visibly updates the background gradient, glass cards, text contrast, CTA accents, 3D lighting, and code-ribbon canvas with zero overlap or console errors.
- `AboutSection` renders clean, non-duplicated text to screen readers, and `npm run build` succeeds cleanly.
