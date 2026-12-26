# CLAUDE.md

Portfolio site, being rebuilt from scratch on `asamgx/rebuild`. The old site is at tag `v1` and stays live from `main` until this branch is merged.

## Decisions

- Next.js (App Router, TypeScript), every page static, hosted on Vercel
- Tailwind 4, only the shadcn components actually used
- Typed data files for experience, projects and resume; MDX for case studies and future posts
- Motion for animation, CSS where it is enough
- Vercel Analytics
- Contact is a `mailto:` link
- No database, auth, Resend, Contentlayer, pliny or Three.js
- One data source feeds the homepage, resume page and print-ready PDF
- Blog stays hidden until there are 2-3 posts
- Design direction: simple, futuristic, easy to navigate. Settle it after the content.

## Status

1. Done: tag `v1`, clear old code
2. Next: scaffold Next.js, Tailwind and MDX (large download, wait for Wi-Fi)
3. Content, then pages, then design, then launch checks and redirects for old URLs

`notes/old-content/` is outdated raw material for the rewrite. Delete it before launch.

The owner is often on a mobile hotspot: avoid unnecessary downloads and screenshots.
