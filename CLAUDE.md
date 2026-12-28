# CLAUDE.md

@AGENTS.md

Portfolio site, being rebuilt from scratch on `asamgx/rebuild`. The old site is at tag `v1` and stays live from `main` until this branch is merged.

## Decisions

- Next.js (App Router, TypeScript), every page static, hosted on Vercel
- Tailwind 4, with shadcn (Base UI) as the main component library. Add components as needed: `npx shadcn@latest add <name>`
- Typed data files for experience, projects and resume; MDX for case studies and future posts
- Motion for animation, CSS where it is enough
- Vercel Analytics
- Contact is a `mailto:` link
- No database, auth, Resend, Contentlayer, pliny or Three.js
- One data source feeds the homepage, resume page and print-ready PDF
- Blog posts are MDX with embedded React components; blog stays hidden until there are 2-3 posts
- Resume stays: a page plus PDF download
- Salary calculator is dropped
- Audience: a personal site for Andrew and anyone curious, not a job or client pitch. Open source tools and side projects matter as much as work.
- Dark by default, with a light mode
- Design direction: simple, futuristic, easy to navigate. Details still open.

## Commands

`npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck`

## Content

All words live in `content/`; `content/README.md` explains it for Andrew. `me.ts`, `work.ts`, `projects.ts`, `unwrapped.ts` and `posts/*.mdx` are his to edit, and `types.ts` describes the fields. Never write site text, jobs, projects or links in a component: add a field instead. `lib/work.ts` works out dates, order and the timeline; `lib/projects.ts` works out links. `numbers.ts` and `activity.json` come from GitHub.

Things that need Andrew are marked `TODO` in those files (`npm run todo`). He will fill them in later: do not invent facts about him.

Posts: `style` is `quiet`, `margins` or `loud`, and the build fails on anything else. `draft: true` adds a bar to try each style. Components usable in posts are listed in `mdx-components.tsx`. The three posts are samples written by Claude. Hide drafts on the real site.

## Status

1. Done: tag `v1`, clear old code
2. Done: Next.js, Tailwind, shadcn, MDX, themes and analytics
3. Done, all choices made: look and feel. Andrew picks from live demos at `/lab` (round 1 was rejected; round 2: Strip, Posters, Quiet page). Andrew liked all of round 2 but found each too simple alone, so `/lab/full` combines them as sections of one homepage. **Chosen as the base layout.** **Palette: Sunflower**, set in `data/theme.ts` (one line to switch; also light/dark, which follows the device). Pigeon, Velvia, Desert and Catppuccin (Mocha/Latte, mauve first, as in Andrew's dotfiles) stay available. All colors are in `app/palettes.css`: never hard-code a color elsewhere. Then inside pages, then movement. The real build must stay easy to change: content in data files, colors and fonts in one place, one component per section. Loves: rauno.me, tucciostudio.com, paco.me. Dislikes: dark 3D or immersive sites, and pages that are too bare. The projects bring the color, the site is the frame. Delete `app/lab` and `public/lab` before launch. wtfsiw's web app is private: only show the public `wtfsiw-cli`
   - "Andrew, unwrapped" (`/lab/unwrapped`, final address `/unwrapped`): a story show like Spotify Wrapped, as an extra page next to the homepage. Never use Spotify's name or branding. Opened from the menu and the "Play my year" door in the activity section (`door.tsx`). Glow look is a WebGL contour map (`glow.tsx`). It plays 12 stories for now; Andrew settles the list when the content is final, using `/lab/unwrapped/pick`. Ideas not built yet are in `data.ts`; trading cards first. Stats are real, from public GitHub data on 2026-12-28.
   - Inside pages, chosen by Andrew:
     - Project (`/lab/project/<id>`, for projects with a `page` in `content/projects.ts`): the Poster layout for every project. Snitchy also gets "Ask the pigeon" as a section inside it.
     - Resume (`/lab/resume`): all three views stay (Big type, Timeline, Paper), Timeline first, and visitors switch between them. Jobs fly between views (`morph.css`). The switch is the time slider ("I have 10 seconds / a minute / all day"), chosen by Andrew. Every view prints the same one-page A4 sheet. Resume facts are from January 2025.
     - Blog (`/lab/blog`): each post picks its own style. See "Writing a post".
   - Movement, chosen by Andrew: pages slide side by side (`app/lab/move`), and Command K opens a "Take me to ___" bar (`app/lab/menu`, new pages and actions go in its `items` list). Wrap every new page in `Page` from `move.tsx`, use the shared `Nav`, and give links towards the homepage `transitionTypes={["back"]}`.
4. Content: the structure is done, Andrew fills it in later. Then move the pages from `/lab` to their real addresses
5. Launch checks and redirects for old URLs. Known: in the built site, a blog address that does not exist answers 200 instead of 404

`notes/old-content/` is outdated raw material for the rewrite. Delete it before launch.

The owner is often on a mobile hotspot: avoid unnecessary downloads and screenshots.
