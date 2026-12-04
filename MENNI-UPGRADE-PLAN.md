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
