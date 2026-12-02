ORELQUMI MINIMAL HOMEPAGE RESTORE — 2 DECEMBER 2026

Only index.html is changed. This file was prepared from the matching homepage with the Founder section already present.

ADDITIONS ONLY:
1. One link to the EXISTING assets/ai-assistant.css stylesheet.
2. One script reference to the EXISTING assets/ai-assistant.js file.
3. The five-card Featured Work section and its scoped CSS/filter script copied from the earlier Orelqumi homepage version, inserted ABOVE the existing Design Directions gallery (not replacing it).

UNCHANGED: all original Homepage content, the Founder section, menu, pricing, academy, service cards, all original scripts, CSS and links. No repository assets, Cloudflare Functions or other website files were modified.

DEPLOY: Back up root index.html in https://github.com/orelqumi/orelqum, compare with this index.html, and only if it still matches your main branch except for the additions, replace root index.html and commit to the Cloudflare-connected branch. Do NOT overwrite any newer live changes.

KEEP existing assets/ai-assistant.js, assets/ai-assistant.css, assets/site-knowledge.json, functions/api/assistant.js and assets/featured-work/*.webp.

VALIDATION: The original AI frontend and backend were not downloaded or modified. Functionality depends on Cloudflare deploying the existing backend and JSON correctly. The HTML checks below passed; test the live deployment for the floating Orelqumi AI button, price questions, project images, all five filter cards, and the founder photos. This package alone does not alter the live site.

CHANGES.patch is a human-readable diff for reviewing the exact modifications.
