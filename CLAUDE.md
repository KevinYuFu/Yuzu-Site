# CLAUDE.md — Yuzu-site

Context for any Claude session working on this project. Read `docs/SITE-PLAN.md` first.

## Project
Kevin's ("Yuzu") personal website. Modern, interactive, scroll-reveal site representing
four identities: Software Engineer, Music Teacher, Rivals (event), DJ/Artist.

## Stack
- **Astro** + **Tailwind CSS**, deployed to **Vercel**, source on **GitHub**.
- Site words are in plain YAML files in `content/`. See the `site-content` skill.
- Interactive islands for animation/scroll-reveal.

## How we work (non-negotiable)
- **Feature branches + PRs.** Never commit straight to main. Kevin reviews & merges.
- **Communicate before changing.** Talk through each change and get agreement before
  editing files. No bulk edits without sign-off.
- **Plan, then slice.** Small, reviewable increments. One concern at a time.
- Explain changes like a reviewer's guide; teach as we go.

## Current status
Live at https://yuzutofu.vercel.app. Home is a holographic tile menu (Arknights-style cluster).
Sections are plugins under `src/modules/`, composed by `src/core/compose.ts`: software, yuzu,
mixing, teacher, rivals, about, contact. Empty values in `content/*.yaml` show as
`[placeholder]`s. No custom domain.

## Run it
- Node is pinned via `.node-version` (24.18.0); fnm auto-switches. Astro needs Node ≥22.12.
- `npm install`, then `npm run dev` → http://localhost:4321. `npm run build` → `dist/`.

## Layout
- `docs/SITE-PLAN.md` — vision, decisions, roadmap, checklist (the master doc).
- `content/*.yaml` — every word on the site. `content/identity.yaml` holds the names and bios.
- `docs/content/*.md` — planning notes. The site does not read them.
- `src/core/compose.ts` — composition root. Loads `src/modules/*/module.ts`.
- `src/modules/<id>/` — one folder per section (metadata, route, view).
- `src/pages/` — `index` (home), `[slug]` (every registered section), `teacher/[id]` (one page per class), `software/projects/` (one page per project) and `404`. `/music` → `/teacher`. `/producer` and `/artist` → `/yuzu`.
- `src/layouts/Base.astro` — shared `<head>`, HUD chrome, Tailwind import.
