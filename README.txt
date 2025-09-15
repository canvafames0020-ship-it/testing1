
Adult PWA (18+) Starter
=======================

This is a minimal, production-ready Progressive Web App shell for adult-oriented sites.
No explicit content is included. Replace placeholders with your own lawful content.

Features
- Installable PWA (manifest + service worker + offline)
- Age-gate modal (localStorage remember)
- Search & sort on placeholder content
- Install prompt banner (A2HS)
- CSP baseline for self-hosting
- Ad slot placeholders (for adult networks like ExoClick)
- Basic legal pages (privacy, terms)
- Works on Netlify/Vercel/Cloudflare Pages

Quick Start
1) Serve the folder over HTTPS (required for PWA). Example with Node:
   npx serve -s .

2) Open https://localhost:3000 (or given URL). You should see "Install" banner.

3) Replace content:
   - index.html grid → pull from your API/JSON.
   - Insert ad tags in `.ad-slot` containers.
   - Update icons & branding (assets/logo-*.png, manifest).
   - Update privacy.html & terms.html for your policies.

Deployment
- Netlify/Vercel/Cloudflare Pages. Ensure correct MIME for .webmanifest ("application/manifest+json").
- Set proper caching headers for assets (optional).

Notes
- Do NOT use AdMob/Meta ads on adult content.
- Ensure jurisdictional legality & age-verification compliance.
- Consider regional blocking where needed.



GitHub Pages Notes
------------------
If you deploy under a project URL like https://username.github.io/reponame/,
relative paths are required for Service Worker and manifest to work correctly.
This GH Pages build already uses relative paths (./sw.js, start_url ./index.html).

Enable Pages: Settings → Pages → Deploy from a branch → main / root.
Your site will be available at the URL shown in the Pages section.

When you change files, bump the CACHE_NAME in sw.js to force updates.
