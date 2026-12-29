# CLAUDE.md

@AGENTS.md

Portfolio site, being rebuilt from scratch on `asamgx/rebuild`. The old site is at tag `v1` and stays live from `main` until this branch is merged.

## Decisions

- Next.js (App Router, TypeScript), every page static, hosted on Vercel. The only server code is `/find` and `/pigeon`, which ask the AI model
- Tailwind 4, with shadcn (Base UI) as the main component library. Add components as needed: `npx shadcn@latest add <name>`
- Typed data files for experience, projects and resume; MDX for case studies and future posts
- Motion for animation, CSS where it is enough
- Vercel Analytics
- Contact is a `mailto:` link
- No database, auth, Resend, Contentlayer, pliny or Three.js
- One data source feeds the homepage, resume page and print-ready PDF
- Blog posts are MDX with embedded React components; the blog stays out of the menu and sitemap until a post without `draft: true` exists (plan: launch it with 2-3)
- Resume stays: a page plus PDF download
- Salary calculator is dropped
- Audience: a personal site for Andrew and anyone curious, not a job or client pitch. Open source tools and side projects matter as much as work.
- Light or dark follows the visitor's device, and they can switch it from the menu
- Design direction: simple, futuristic, easy to navigate

## Commands

`npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck`

## Content

All words live in `content/`; `content/README.md` explains it for Andrew. `me.ts`, `work.ts`, `projects.ts`, `unwrapped.ts` and `posts/*.mdx` are his to edit, and `types.ts` describes the fields. `settings.ts` has every switch (colors, light or dark, Unwrapped, blog, activity, first resume view, AI), read when the site is built. Vercel Flags was considered and not used: it would need server code on every page visit. Anything Andrew may want to switch later goes in `settings.ts`. Never write site text, jobs, projects or links in a component: add a field instead. `lib/work.ts` works out dates, order and the timeline; `lib/projects.ts` works out links. `years.json` and `activity.json` come from GitHub (`scripts/numbers.mjs`, run by `npm run numbers` and weekly by `.github/workflows/numbers.yml`, which only works from `main`); `numbers.ts` works everything out from them.

Things that need Andrew are marked `TODO` in those files (`npm run todo`). He will fill them in later: do not invent facts about him.

Posts: `style` is `quiet`, `margins` or `loud`, and the build fails on anything else. `draft: true` adds a bar to try each style. Components usable in posts are listed in `mdx-components.tsx`, live in `components/blog/pieces`, and are all shown in `everything-a-post-can-do.mdx`: add new ones there and to `content/README.md`. One-off components for a single post go in `components/blog/demos`. Code and chart colors are in `app/palettes.css`. The five posts are samples written by Claude. Drafts only show in `npm run dev`. A published post needs a `date`; `tags` are optional. `listPosts()` feeds the blog page (search and tags in `finder.tsx`), the homepage Writing section, `/feed.xml` and `/posts.json`, which the Command K menu searches. Andrew does not want likes, view counts, comments, a newsletter, Spotify or live GitHub stars.

## Look and feel

All chosen by Andrew from live demos. Offer several live options before changing any of it.

- Loves: rauno.me, tucciostudio.com, paco.me. Dislikes: dark 3D or immersive sites, and pages that are too bare. The projects bring the color, the site is the frame.
- Palette: Sunflower, set in `content/settings.ts`. Pigeon, Velvia, Desert and Catppuccin stay available. All colors are in `app/palettes.css`: never hard-code one elsewhere.
- Homepage (`/`, `components/home`): opening poster, sideways Projects strip, Work, Activity, Writing (only with a published post), Now, Say hi.
- Projects (`/projects/<id>`, `components/project`): the Poster layout, for projects with a `page` in `content/projects.ts`. Snitchy also has "Ask the pigeon".
- Resume (`/resume`, `components/resume`): Big type, Timeline (first) and Paper, switched with the time slider. Jobs fly between views (`morph.css`). Every view prints the same one-page A4 sheet.
- Blog (`/blog`, `components/blog`): each post picks its own style.
- Unwrapped (`/unwrapped`, `components/unwrapped`): a story show like Spotify Wrapped. Never use Spotify's name or branding. 12 stories for now, listed in `content/unwrapped.ts`; Andrew settles them when the content is final, using `/unwrapped/pick`, which only exists in development. Ideas not built yet are in `data.ts`; trading cards first. Andrew wants the whole look redone (background, visuals, cards, transitions): he chose **Card pack**, and it has to be really impressive. The visitor tears open a foil pack and collects the stories as cards. `unwrapped` in `content/settings.ts` is what `/unwrapped` shows: `stories` (the old one, for now), `pack` or `off`. Everywhere but the live site, both are also at `/unwrapped/stories` and `/unwrapped/pack`, with a small switch between them (`components/unwrapped/version.tsx`), so Andrew can compare. The pack is in `components/unwrapped/pack`: tear the pack, 12 cards turn over one by one, then lie together. It is built on **foilpack**, Andrew's own library (`~/code/packui`, another session, do not edit it), installed from npm as `@asamgx/foilpack`, at an exact version. After an update, film the pack again and look for flashes. foilpack does the pack, tear, light and movements; the pictures, words, card faces, pack layout and order are ours. On phones and tablets both versions move up and down with the finger, one story or card per swipe (`components/unwrapped/swipe.ts`); Andrew asked for this. Andrew chose: every card is one real object shot in a studio on one color, edge to edge; Sunflower pack first, visitors can switch to Night, Tomato or Green. No rays, and no flat drawings: two rounds of those failed. The pictures are 3D scenes in `notes/cards-3d` (one Blender script per card, `studio.py` for the light); each also makes a foil map saying which parts are metal. Year, day, hour and stars are drawn from `years.json`, so shoot them again when the numbers close. `/unwrapped/cards` (development only) shows the plain cards, which are also what visitors without WebGL get. Before launch: Safari, a real phone, and replacing the old stories. Then delete `worlds` and the old drawings in `deck`. Stats are real, from public GitHub data. Unwrapped is per calendar year: 2026 closes at midnight in Cairo on New Year's Eve and is kept, then 2027 is collected and takes over when it ends. Still to do: a way to open older years, once there are two. The card words are `cards` in `content/unwrapped.ts`.
- Movement: pages slide side by side (`components/site/move`), and Command K opens a "Take me to ___" bar (`components/site/menu`). Wrap every new page in `Page` from `move.tsx`, use the shared `Nav`, and give links towards the homepage `transitionTypes={["back"]}`.
- Top bar (`components/site/nav`): the logo on the left, plain links on the right, and "Take me to ___", which opens the Command K menu. No box: it takes the color of the page. Phones show only the logo and "Take me to ___".
- Links that leave the site end with a small arrow, by themselves (`app/outside.css`; `data-plain` leaves it out). The menu and "Next project" stay on the site: `placeOf` gives a project's own page, or its card on the homepage (`/#storix`). Only the card itself leads out (`linkOf`).
- Logo: `lib/logo.ts` (flat, also in `app/icon.svg`) and `components/site/pyramid.tsx`, a 3D version that rests exactly as the flat one. Change them together.
- Search engines and AI: `lib/meta.ts` (titles, canonical, previews), `lib/facts.ts` (structured data), `/llms.txt`, sitemap and robots. Preview pictures are the `opengraph-image.tsx` files, drawn by `lib/card.tsx`. Every new page needs `meta()` and a picture. All of it reads from `content/`.
- Smart search (`components/search`, `app/find`): when normal search finds nothing, a decision model on OpenRouter picks a page or post (`typesafe/jev-1.16`; it beat `liquid/d1.3` on 44 test phrases). It is optional: without a key, credit or an answer within a second (it tries twice), normal search is all there is. The key is `OPENROUTER_API_KEY` in `.env` (never committed), and has to be added on Vercel. New places go in `components/site/menu/places.ts`, with a fuller description in `guess.ts`.
- Ask the pigeon (`components/project/pigeon`, `app/pigeon`): on Snitchy, visitors type anything and the same model picks one of the replies in `content/projects.ts` (`talk`), or gives a joke verdict. Without AI the ready-made questions still work. It never judges people. One huge answer at a time, with a lie detector needle; Andrew chose it over a chat and a wall of cards (commit 01a8897). The 404 page guesses too (`components/site/lost.tsx`). Both share `lib/decide.ts` and `lib/typed.ts` with smart search.
- wtfsiw's web app is private: only show the public `wtfsiw-cli`.

## Status

1. Done: design, structure, real addresses, redirects from the old site, 404 page, sitemap
2. Waiting for Andrew: the content (`npm run todo`)
3. Launch checks: `OPENROUTER_API_KEY` on Vercel with a monthly limit, speed, accessibility, then merge to `main`. The branch is pushed and previewed on Vercel; it stays a preview until Andrew says to go live

`notes/old-content/` is outdated raw material for the rewrite. Delete it before launch.

The owner is often on a mobile hotspot: avoid unnecessary downloads and screenshots.
